import api from "../api.js";

export const getSpellCheck = async (card) => { 
    return await api(`/prompt/spellcheck`, "POST",{
content: card.content
}
);};

export const getTranslate = async (card, country) => {return await api(`/prompt/translate`, "POST", {
content: card.content , lang: country
})};