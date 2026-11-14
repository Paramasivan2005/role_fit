import React from "react";

const EditorLayout = ({ editorPanel, previewPanel }) => {
  return (
    <main className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
      {/* Left: Editor Panel */}
      <section>
        {editorPanel}
      </section>

      {/* Right: Resume Preview Panel */}
      <section>
        {previewPanel}
      </section>
    </main>
  );
};

export default EditorLayout;
