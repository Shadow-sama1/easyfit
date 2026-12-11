import { z } from 'zod'
import { Resend } from 'resend'

const LeadSchema=z.object({
  name:z.string().trim().min(2).max(80),
  phone:z.string().trim().min(7).max(30),
  goal:z.string().trim().min(2).max(80),
  message:z.string().trim().max(1000).optional().default(''),
  website:z.string().trim().max(0).optional().default('')
})
const attempts=new Map<string,{count:number;reset:number}>()
export default defineEventHandler(async(event)=>{
  if(getMethod(event)!=='POST') throw createError({statusCode:405,statusMessage:'Method not allowed'})
  const ip=getRequestHeader(event,'x-forwarded-for')?.split(',')[0]?.trim()||getRequestIP(event,{xForwardedFor:true})||'unknown'
  const now=Date.now(); const limit=attempts.get(ip)
  if(limit&&limit.reset>now&&limit.count>=5) throw createError({statusCode:429,statusMessage:'Too many enquiries. Please try again later.'})
  if(!limit||limit.reset<=now) attempts.set(ip,{count:1,reset:now+10*60*1000}); else limit.count++
  const raw=await readBody(event)
  const parsed=LeadSchema.safeParse(raw)
  if(!parsed.success) throw createError({statusCode:400,statusMessage:'Please check the required fields and try again.'})
  const config=useRuntimeConfig()
  if(config.resendApiKey&&config.leadToEmail){
    try {
      const resend=new Resend(config.resendApiKey)
      await resend.emails.send({from:'Eazy Fit <leads@eazyfit.example>',to:[config.leadToEmail],subject:`New Eazy Fit lead: ${parsed.data.name}`,text:`Name: ${parsed.data.name}\nPhone: ${parsed.data.phone}\nGoal: ${parsed.data.goal}\nMessage: ${parsed.data.message}`})
    } catch { throw createError({statusCode:502,statusMessage:'The enquiry could not be delivered. Please try again.'}) }
  } else if(process.dev) console.info('[lead]',parsed.data)
  return {ok:true}
})
