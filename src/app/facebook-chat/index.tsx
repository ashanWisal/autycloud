"use client";
import React from "react";
import { FacebookProvider, CustomChat } from "react-facebook";

const FacebookChat = () => {
  return (
    <FacebookProvider appId="786878309852615" chatSupport>
      <CustomChat pageId="121873430999721" minimized={false} />
    </FacebookProvider>
  );
};

export default FacebookChat;
