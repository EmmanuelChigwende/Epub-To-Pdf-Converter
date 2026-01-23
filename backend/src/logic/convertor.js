import {initEpubFile} from '@lingo-reader/epub-parser'
import {PDFDocument} from 'pdf-lib'

async function Convert(req,res) {
    try{

        const buffer = req.file.buffer
        let bufferparsed = null

        if(!buffer){
            console.log('buffer is empty')
        }

        try{
            const ParsedBuffer = await initEpubFile(buffer)
            console.log(ParsedBuffer.getMetadata())
            bufferparsed = ParsedBuffer.getMetadata()
        }
        catch(err){
            return err
        }

        return res.json(bufferparsed)
    }
    catch(err){
        console.log(err)
    }
}

export default Convert