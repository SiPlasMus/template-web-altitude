import React from 'react';
import { useTheme } from '../../theme/ThemeProvider';

import Select from '../ui/Select';

const Header: React.FC = () => {
    const { theme, setTheme, themes } = useTheme();

    return (
        <header className="app-header">
            <div className="brand">ALTITUDE Template</div>
            <div className="spacer" />
            <Select
                aria-label="Theme"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                options={themes.map((t) => ({ value: t, label: t }))}
            />
        </header>
    );
};

export default Header;