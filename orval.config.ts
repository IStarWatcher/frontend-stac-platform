import { defineConfig } from 'orval';

export default defineConfig({
  stac_proxy: {
    input: {
      target: 'http://localhost:8000/api',
    },
    output: {
      mode: 'tags-split',
      target: './src/api/generated',
      schemas: './src/api/generated/model',
      client: 'react-query',
      httpClient: 'axios',
      override: {  
        mutator: {
          path: './src/api/axios.ts',
          name: 'stac',
        },
      },  
    },
  },
});