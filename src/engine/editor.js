// SWAMI KARUPPASWAMI THUNNAI

import { getEditorID, getToolbarID } from "./idGenerator";

const createEditor = (id) => {
    const editorContainer = document.querySelector(id);
    const editorID = getEditorID(id);
    const toolbarID = getToolbarID(id);
    const toolbarDiv = document.createElement("div");
    toolbarDiv.id = toolbarID;
    editorContainer.appendChild(toolbarDiv);
    const editorDiv = document.createElement("div");
    editorDiv.id = editorID;
    editorDiv.contentEditable = true;
    editorContainer.appendChild(editorDiv);
};

export { createEditor };