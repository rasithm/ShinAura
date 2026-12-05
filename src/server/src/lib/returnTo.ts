export function safeReturnTo(value:unknown):string {
 if(typeof value!=='string'||!value.startsWith('/')||value.startsWith('//')||value.includes('\\'))return '/';
 return Array.from(value).some(c=>c.charCodeAt(0)<32)?'/':value;
}
