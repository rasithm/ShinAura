import { afterEach, expect, test, vi } from 'vitest';
import {api} from '../src/lib/api';
afterEach(()=>vi.unstubAllGlobals());
test('mutations identify same-origin application requests',async()=>{
 const fetcher=vi.fn().mockResolvedValue(Response.json({ok:true}));vi.stubGlobal('fetch',fetcher);
 await api('example',{method:'PATCH'});expect(fetcher.mock.calls[0][1].headers.get('X-Requested-With')).toBe('ShinAura');
});
