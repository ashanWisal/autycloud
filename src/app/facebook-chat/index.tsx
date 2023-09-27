'use client'
import React from "react";
import { FacebookProvider, CustomChat } from "react-facebook";

const FacebookChat = () => {
  return (
    <FacebookProvider 
    appId="124235670779272" 
    chatSupport
    >
    <CustomChat
       pageId="1029817854708737"
        minimized={false}
        />
    </FacebookProvider>
  );
};

export default FacebookChat;
