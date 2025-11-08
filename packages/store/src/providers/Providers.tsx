
import {Provider as JotaiProvider } from "jotai";
import React from "react";

export const Providers = ({children}: {children: React.ReactNode}) =>{
    return <JotaiProvider>{children}</JotaiProvider>
}