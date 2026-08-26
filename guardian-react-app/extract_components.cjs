const fs = require('fs');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const path = require('path');

const filePath = path.join(__dirname, 'src', 'App.jsx');
const code = fs.readFileSync(filePath, 'utf8');

const ast = parser.parse(code, {
  sourceType: 'module',
  plugins: ['jsx']
});

const components = {
  Navigation: null,
  Hero: null,
  Features: [],
  Testimonial: null,
  Pricing: null,
  CTA: null,
  Footer: null
};

// We want to replace these elements in the original AST with component references.
const replacements = [];

traverse(ast, {
  JSXOpeningElement(path) {
    const nameAttr = path.node.attributes.find(
      attr => attr.type === 'JSXAttribute' && attr.name.name === 'data-framer-name'
    );
    
    if (nameAttr && nameAttr.value.type === 'StringLiteral') {
      const name = nameAttr.value.value;
      
      // Handle the main sections
      if (name === 'Navigation' && !components.Navigation) {
        // Navigation is inside a Desktop variant wrapper, let's grab the parent of the parent of Navigation to include the wrapper.
        // Actually, the wrapper is `<div className="framer-XkIhK...`
        // Let's just grab the whole JSXElement that has data-framer-name="Navigation".
        // Wait, the Navigation is inside `ssr-variant hidden-lr3eb8`. 
        // Let's just grab the JSXElement of Navigation for simplicity, or its parent if needed.
        components.Navigation = path.parentPath.node;
        replacements.push({ path: path.parentPath, componentName: 'Navbar' });
        path.skip();
      } else if (name === 'Hero' && !components.Hero) {
        components.Hero = path.parentPath.node;
        replacements.push({ path: path.parentPath, componentName: 'Hero' });
        path.skip();
      } else if (name === 'Features') {
        components.Features.push(path.parentPath.node);
        replacements.push({ path: path.parentPath, componentName: `Features${components.Features.length}` });
        path.skip();
      } else if (name === 'Testimonial' && !components.Testimonial) {
        components.Testimonial = path.parentPath.node;
        replacements.push({ path: path.parentPath, componentName: 'Testimonial' });
        path.skip();
      } else if (name === 'Pricing' && !components.Pricing) {
        components.Pricing = path.parentPath.node;
        replacements.push({ path: path.parentPath, componentName: 'Pricing' });
        path.skip();
      } else if (name === 'CTA' && !components.CTA) {
        components.CTA = path.parentPath.node;
        replacements.push({ path: path.parentPath, componentName: 'CTA' });
        path.skip();
      }
    }
    
    // The footer is a bit tricky, it's wrapped in `<div className="framer-u3v3it-container">`
    if (path.node.name.name === 'div') {
      const classAttr = path.node.attributes.find(
        attr => attr.type === 'JSXAttribute' && attr.name.name === 'className' && attr.value.value === 'framer-u3v3it-container'
      );
      if (classAttr && !components.Footer) {
        components.Footer = path.parentPath.node;
        replacements.push({ path: path.parentPath, componentName: 'Footer' });
        path.skip();
      }
    }
  }
});

// Create components dir
const componentsDir = path.join(__dirname, 'src', 'components');
if (!fs.existsSync(componentsDir)) {
  fs.mkdirSync(componentsDir);
}

// Generate files for extracted components
const generateComponentFile = (name, node) => {
  const code = generate(node).code;
  const content = `import React from 'react';\n\nexport default function ${name}() {\n  return (\n    ${code}\n  );\n}\n`;
  fs.writeFileSync(path.join(componentsDir, `${name}.jsx`), content);
};

if (components.Navigation) generateComponentFile('Navbar', components.Navigation);
if (components.Hero) generateComponentFile('Hero', components.Hero);
components.Features.forEach((node, i) => generateComponentFile(`Features${i + 1}`, node));
if (components.Testimonial) generateComponentFile('Testimonial', components.Testimonial);
if (components.Pricing) generateComponentFile('Pricing', components.Pricing);
if (components.CTA) generateComponentFile('CTA', components.CTA);
if (components.Footer) generateComponentFile('Footer', components.Footer);

// Replace nodes in AST
replacements.reverse().forEach(({ path: nodePath, componentName }) => {
  const jsxIdentifier = { type: 'JSXIdentifier', name: componentName };
  nodePath.replaceWith({
    type: 'JSXElement',
    openingElement: {
      type: 'JSXOpeningElement',
      name: jsxIdentifier,
      attributes: [],
      selfClosing: true
    },
    closingElement: null,
    children: []
  });
});

// Update imports
ast.program.body.unshift(
  ...replacements.map(({ componentName }) => ({
    type: 'ImportDeclaration',
    specifiers: [
      {
        type: 'ImportDefaultSpecifier',
        local: { type: 'Identifier', name: componentName }
      }
    ],
    source: { type: 'StringLiteral', value: `./components/${componentName}` }
  }))
);

const newAppCode = generate(ast).code;
fs.writeFileSync(filePath, newAppCode);

console.log('Extraction complete!');
