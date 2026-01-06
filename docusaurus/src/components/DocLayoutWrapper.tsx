// import React from 'react';
// import DocItem from '@theme/DocItem';
// import ChatbotWidget from './ChatbotWidget';
// import ChapterControls from './ChapterControls';

// type Props = {
//   content?: {
//     metadata?: {
//       id?: string; // chapter/document ID
//     };
//   };
// };

// export default function DocLayoutWrapper(props: Props) {
//   // Get the current document/chapter ID
//   const docId = props?.content?.metadata?.id || 'unknown';

//   return (
//     <>
//       {/* Original Docusaurus documentation content */}
//       <DocItem {...props} />

//       {/* Optional chapter-specific controls */}
//       <ChapterControls />

//       {/* Chatbot AI widget with current chapter ID */}
//       <ChatbotWidget chapterId={docId} />
//     </>
//   );
// }
