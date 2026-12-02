import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const configPath = fileURLToPath(new URL('./tsconfig.json', import.meta.url));
const config = ts.readConfigFile(configPath, ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(config.config ?? {}, ts.sys, dirname(configPath));
const program = ts.createProgram(parsed.fileNames, parsed.options);

// Keep source imports extensionless and emit explicit paths for Node's ES module loader.
function nodeImports(context) {
  const { factory } = context;
  return (file) => {
    function runtimePath(specifier) {
      if (!ts.isStringLiteral(specifier) || !/^\.{1,2}\//.test(specifier.text)) return specifier;
      const path = resolve(dirname(file.fileName), specifier.text);
      if (program.getSourceFile(path + '.ts')) return factory.createStringLiteral(specifier.text + '.js');
      if (program.getSourceFile(resolve(path, 'index.ts'))) {
        return factory.createStringLiteral(specifier.text.replace(/\/$/, '') + '/index.js');
      }
      return specifier;
    }

    function visit(node) {
      if (ts.isImportDeclaration(node)) {
        return factory.updateImportDeclaration(node, node.modifiers, node.importClause, runtimePath(node.moduleSpecifier), node.attributes);
      }
      if (ts.isExportDeclaration(node) && node.moduleSpecifier) {
        return factory.updateExportDeclaration(node, node.modifiers, node.isTypeOnly, node.exportClause, runtimePath(node.moduleSpecifier), node.attributes);
      }
      if (ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword && node.arguments.length) {
        const [specifier, ...options] = node.arguments;
        return factory.updateCallExpression(node, node.expression, node.typeArguments, [runtimePath(specifier), ...options]);
      }
      return ts.visitEachChild(node, visit, context);
    }
    return ts.visitNode(file, visit);
  };
}

const diagnostics = [...(config.error ? [config.error] : []), ...parsed.errors, ...ts.getPreEmitDiagnostics(program)];
if (!diagnostics.some(({ category }) => category === ts.DiagnosticCategory.Error)) {
  diagnostics.push(...program.emit(undefined, undefined, undefined, false, { after: [nodeImports] }).diagnostics);
}
if (diagnostics.length) {
  console.error(ts.formatDiagnosticsWithColorAndContext(diagnostics, {
    getCanonicalFileName: (file) => file,
    getCurrentDirectory: ts.sys.getCurrentDirectory,
    getNewLine: () => ts.sys.newLine,
  }));
}
if (diagnostics.some(({ category }) => category === ts.DiagnosticCategory.Error)) process.exitCode = 1;
