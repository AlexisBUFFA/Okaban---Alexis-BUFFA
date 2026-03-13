import "dotenv/config";
import { StatusCodes } from "http-status-codes";

export async function messageToMistral(req, res) {
try {
        const BODY = {
            model: process.env.MISTRAL_MODEL,
            messages: [
                {
                    role:"user",
                    content:req.body.prompt
                }
            ]
        }
        const result = await fetch(process.env.MISTRAL_BASE_URL,{
            method: "POST",
            headers:{
                "Authorization": `Bearer ${process.env.MISTRAL_APIKEY}` ,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(BODY)
        })
        const data = await result.json();
        const content = data.choices[0].message.content;
        res.json(content);
    } catch (error) {
        res.status(StatusCodes.BAD_REQUEST).json({error})
    }
}

export async function spellcheckIa(req, res){
    try {
        const BODY = {
            model: process.env.MISTRAL_MODEL,
            messages: [
                {
                    role: "system",
                    content: "Tu es un correcteur orthographique et grammatical. Corrige le texte de l'utilisateur en respectant la grammaire, l'orthographe et la ponctuation française. Renvoie UNIQUEMENT le texte corrigé, sans explications."
                },
                {
                    role:"user",
                    content: req.body.content
                }
            ]
        }
        const result = await fetch(process.env.MISTRAL_BASE_URL,{
            method: "POST",
            headers:{
                "Authorization": `Bearer ${process.env.MISTRAL_APIKEY}` ,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(BODY)
        })
        const data = await result.json();

        const correctedText = data.choices[0].message.content;

        return res.json(correctedText);
        
    }catch{
            res.status(StatusCodes.BAD_REQUEST)
    }
}
export async function translateText(req, res) {
    try {
        
        const { text , lang } = req.body;
        const BODY = {
            model: process.env.MISTRAL_MODEL,
            messages: [
                {
                    role: "system",
                    content: `Tu es un traducteur professionnel. Traduis le texte de l'utilisateur en ${req.body.lang}. Renvoie UNIQUEMENT le texte traduit, sans explications.`
                },
                {
                    role: "user",
                    content: req.body.content
                }
            ]
        };
        const result = await fetch(process.env.MISTRAL_BASE_URL,{
            method: "POST",
            headers:{
                "Authorization": `Bearer ${process.env.MISTRAL_APIKEY}` ,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(BODY)
        });
        const data = await result.json();
        const translatedText = data.choices[0].message.content;
        
        res.json(translatedText);
    } catch (error) {
        res.status(StatusCodes.BAD_REQUEST).json({ error: error.message });
    }
}