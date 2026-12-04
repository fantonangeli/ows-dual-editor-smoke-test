import { DualEditor } from "@openworkflowspec/dual-editor";
import "@openworkflowspec/dual-editor/styles.css";
import EditorWorker from "@openworkflowspec/text-editor/editor-worker?worker";
import LanguageServiceWorker from "@openworkflowspec/text-editor/worker?worker";
import { useState } from "react";
import { createRoot } from "react-dom/client";

Object.assign(self, {
  MonacoEnvironment: {
    getWorker(_workerId: string, label: string) {
      if (label === "editorWorkerService") {
        return new EditorWorker();
      }
      throw new Error(`Unexpected Monaco worker: ${label}`);
    },
  },
});

const initialContent = `document:
  dsl: 1.0.0
  namespace: smoke-test
  name: hello-world
  version: 0.1.0
do:
  - greet:
      set:
        message: Hello, world!
`;

function App() {
  const [content, setContent] = useState(initialContent);
  return (
    <DualEditor
      content={content}
      language="yaml"
      createLanguageServiceWorker={() => new LanguageServiceWorker()}
      onContentChange={setContent}
    />
  );
}

createRoot(document.getElementById("root")!).render(<App />);
