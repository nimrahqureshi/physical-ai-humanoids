import React from 'react';
import DocItem from '@theme-original/DocItem';
import ChatbotWidget from '../../components/ChatbotWidget';

export default function DocItemWrapper(props: any) {
  const docId = props?.content?.metadata?.id;

  return (
    <>
      <DocItem {...props} />
      <ChatbotWidget chapterId={docId} />
    </>
  );
}
