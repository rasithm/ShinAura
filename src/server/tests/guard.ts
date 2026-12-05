export function requireTestDatabase(name:string|undefined){
 if(name!=='shinaura_test'||!name.endsWith('_test'))throw Error('Unsafe database for integration tests');
}
