import React, {createContext, useContext} from 'react';
// Все надписи — через tr(). Для второго языка добавить словарь и --props='{"lang":"en"}'.
export type Lang = 'ru' | 'en';
const dict: Record<Lang, Record<string, string>> = {ru: {}, en: {}};
export const LangCtx = createContext<Lang>('ru');
export const useTr = () => {
  const lang = useContext(LangCtx);
  return (s: string) => dict[lang][s] ?? s;
};
export const Tr: React.FC<{children: string}> = ({children}) => {
  const tr = useTr();
  return <>{tr(children)}</>;
};
