// 镜像用的空实现，顶替 https://framer.com/edit/init.mjs（Framer 页内编辑条）。什么都不画，也不联网。
export function createEditorBar() { return function EditorBarStub() { return null; }; }
export default createEditorBar;
