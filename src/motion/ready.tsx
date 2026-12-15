import { createContext, useContext } from "react";

/** Indica que o preloader terminou e as animações de entrada podem começar. */
export const ReadyContext = createContext(false);
export const useAppReady = () => useContext(ReadyContext);
