import {initEpubFile} from '@lingo-reader/epub-parser'

async function Convert(req,res) {
    try{
        const buffer = req.file.buffer
        const originalName = req.file.originalname
        let bufferparsed = null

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