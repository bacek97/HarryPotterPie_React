// npm create vite@latest harrypotter
// cd harrypotter
// npm install antd @ant-design/plots lodash --save
// npm i --save-dev @types/lodash
// npm run dev

import { Spin } from 'antd';
import React from 'react';
import CharactersProvider from './CharactersProvider';
import HogwartsPieWithFilter from './HogwartsPieWithFilter';


const App: React.FC = () => (
  <CharactersProvider>
    {(characters, loading) =>
      loading ? (
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <Spin size="large" />
        </div>
      ) : (
        <HogwartsPieWithFilter characters={characters} />
      )
    }
  </CharactersProvider>
);

export default App;
