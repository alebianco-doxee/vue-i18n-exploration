// https://astexplorer.net/
// https://jscodeshift.com/

export const parser = 'babel';

export default function transformer(file, api) {
  if (file.path.endsWith('squeezer.js')) {
    return modifySqueezer(file, api);
  } else if (file.path.endsWith('infuser.js')) {
    return modifyInfuser(file, api);
  }
}

function modifyInfuser(file, api) {
  const j = api.jscodeshift;

  return j(file.source)
    .find(j.Identifier)
    .filter((path) => path.node.name === 'buildContent')
    .closestScope()
    .find(j.IfStatement)
    .filter((path) => j(path.node.test).toSource() === "block.type === 'i18n'")
    .at(0)
    .filter((path) => path.node.consequent.body.at(0).type !== 'IfStatement')
    .forEach((path) => {
      const _test = j.binaryExpression(
        '===',
        j.memberExpression(j.identifier('block'), j.identifier('src')),
        j.identifier('undefined')
      );
      const _consequent = j.blockStatement(
        path.node.consequent.body.slice(0, -1)
      );
      const _if = j.ifStatement(_test, _consequent);

      path.node.consequent.body = [_if, path.node.consequent.body.at(-1)];
    })
    .toSource();
}

function modifySqueezer(file, api) {
  const j = api.jscodeshift;

  return j(file.source)
    .find(j.Identifier)
    .filter((path) => path.node.name === 'squeezeFromCustomBlocks')
    .closestScope()
    .find(j.IfStatement)
    .filter((path) => j(path.node.test).toSource() === "block.type === 'i18n'")
    .find(j.BinaryExpression)
    .at(0)
    .forEach((path) => {
      j(path).replaceWith("block.type === 'i18n' && block.src === undefined");
    })
    .toSource();
}
