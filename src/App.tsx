import { useState } from 'react';
import './App.css';
import Header, { ComponentPage } from './demos/components/header/header';
import ButtonDemo from './demos/components/button-demo/button-demo';
import TextFieldDemo from './demos/components/textfield-demo/textfield-demo';
import AvatarDemo from './demos/components/avatar-demo/avatar-demo';
import IconButtonDemo from './demos/components/icon-button-demo/icon-button-demo';
import BadgeDemo from './demos/components/badge-demo/badge-demo';
import CheckBoxDemo from './demos/components/check-box-demo/check-box-demo';
import TooltipDemo from './demos/components/tooltip-demo/tooltip-demo';

function App() {
  const [activePage, setActivePage] = useState<ComponentPage>('Button');

  return (
    <div className="ds-app">
      <Header active={activePage} onSelect={setActivePage} />
      <main className="ds-content">
        {activePage === 'Button' && <ButtonDemo />}
        {activePage === 'TextField' && <TextFieldDemo />}
        {activePage === 'Avatar' && <AvatarDemo />}
        {activePage === 'IconButton' && <IconButtonDemo />}
        {activePage === 'Badge' && <BadgeDemo />}
        {activePage === 'CheckBox' && <CheckBoxDemo />}
        {activePage === 'Tooltip' && <TooltipDemo />}
      </main>
    </div>
  );
}

export default App;
