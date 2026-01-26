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
            const chapters = ParsedBuffer.getPageList()

            if(!chapters){
                return res.send('no pages found')
            }
            else{
              try{
                const pdfCompiler =  await PDFDocument.create()
               

                for(let chapter = 0; chapter < chapters.length-1; chapter++){
                    const page = pdfCompiler.addPage()
                    const {content} = chapters[chapter]

                    page.drawText(content),{
                        x:50,
                        y:750,
                        
                    }
                }
                

                const compiledPDF = await pdfCompiler.save()
                res.setHeader('Content-Type','application/pdf')
                res.send(compiledPDF)
                console.log("yeah im done you can download this now")
              } 
              catch(err){
                console.log(err,"failed compiling pages to pdf")
              } 
            }


            bufferparsed = ParsedBuffer.getMetadata()
        }
        catch(err){
            return err
        }

    }
    catch(err){
        console.log(err)
    }
}

export default Convert