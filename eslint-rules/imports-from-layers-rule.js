import path from 'path';

export default {
  rules: {
    'enforce-layered-architecture': {
      meta: {
        type: 'problem',
        fixable: 'code',
        docs: {
          description:
            'Enforce layered architecture, where modules can import only from the next layer.',
        },
        schema: [],
        messages: {
          businessImport: "Module 'business' can import only 'infrastructure'.",
          infraImport: "Module 'infrastructure' can import only itself.",
        },
      },
      create(context) {
        return {
          ImportDeclaration(node) {
            const importPath = node.source.value;
            const filePath = context.filename;

            // Normalize the file path to ensure consistent use of slashes
            const normalizedFilePath = path.normalize(filePath);
            const pathnameWithNormalizedSlashes = normalizedFilePath.replace(/\\/g, '/');

            let hasFix = false;

            // Extract the layer from the file path
            const layers = ['infrastructure', 'business'];
            const alias = ['@infrastructure', '@business'];
            const importPathWithAlias = importPath.split('/')[0];

            const currentLayer = layers.find(layer =>
              pathnameWithNormalizedSlashes.includes(`/${layer}/`),
            );

            // Skip if the file doesn't belong to one of the defined layers
            if (!currentLayer) return;

            // Allow imports from third-party libraries (anything starting with '@' or a package name)
            if (importPath.startsWith('@') && !alias.includes(importPathWithAlias)) {
              return;
            }

            // Allow self-imports (imports within the same layer)
            if (importPath.startsWith(`@${currentLayer}/`)) {
              return;
            }

            if (currentLayer === 'infrastructure' && alias.includes(importPathWithAlias)) {
              if (!importPath.startsWith('@core/') && importPath.startsWith('@')) {
                hasFix = true;
                context.report({
                  node,
                  messageId: 'infraImport',
                  fix(fixer) {
                    return fixer.remove(node); // Remove the invalid import
                  },
                });
              }
            }

            if (currentLayer === 'business' && alias.includes(importPathWithAlias)) {
              if (!importPath.startsWith('@infrastructure/') && importPath.startsWith('@')) {
                hasFix = true;
                context.report({
                  node,
                  messageId: 'businessImport',
                  fix(fixer) {
                    return fixer.remove(node); // Remove the invalid import
                  },
                });
              }
            }

            // If no fixes were found, return null
            if (!hasFix) {
              return null;
            }
          },
        };
      },
    },
  },
};
