import {expect,test} from 'vitest';
import {requireTestDatabase} from './guard';
test('development database is refused',()=>{expect(()=>requireTestDatabase('shinaura')).toThrow('Unsafe database')});
