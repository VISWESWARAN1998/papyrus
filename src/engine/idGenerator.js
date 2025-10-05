// SWAMI KARUPPASWAMI THUNNAI

import { PapyrusConstants } from "../constants"

const getEditorID = (editorContainerId) => {
    return PapyrusConstants.EDITOR_DIV_PREFIX + editorContainerId.substring(1);
};

const getToolbarID = (editorContainerId) => {
    return PapyrusConstants.TOOLBAR_DIV_ID + editorContainerId.substring(1);
};

export { getEditorID, getToolbarID };