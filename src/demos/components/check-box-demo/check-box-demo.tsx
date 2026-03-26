import { useMemo, useState } from 'react';
import { CheckBox } from '@/components';

type Option = {
  label: string;
  value: string;
  checked: boolean;
  disabled?: boolean;
};

const initialGameOptions: Option[] = [
  { label: 'Mario Kart', value: 'mario-kart', checked: true },
  { label: 'FIFA', value: 'fifa', checked: false },
  { label: 'GTA', value: 'gta', checked: true },
  { label: 'Call of Duty', value: 'cod', checked: false, disabled: true },
];

const initialInformOptions: Option[] = [
  { label: 'Informe de gestión', value: 'gestion', checked: true },
  { label: 'Informe financiero', value: 'financiero', checked: true },
  { label: 'Informe de auditoría', value: 'auditoria', checked: false },
];

function getGroupState(options: Option[]) {
  const enabledOptions = options.filter((option) => !option.disabled);
  const checkedCount = enabledOptions.filter((option) => option.checked).length;

  return {
    allSelected:
      enabledOptions.length > 0 && checkedCount === enabledOptions.length,
    indeterminate:
      checkedCount > 0 && checkedCount < enabledOptions.length,
  };
}

function updateAllOptions(options: Option[], checked: boolean) {
  return options.map((option) =>
    option.disabled ? option : { ...option, checked },
  );
}

function updateSingleOption(options: Option[], value: string, checked: boolean) {
  return options.map((option) =>
    option.value === value ? { ...option, checked } : option,
  );
}

function selectedLabels(options: Option[]) {
  return options.filter((option) => option.checked).map((option) => option.label);
}

function CheckBoxDemo() {
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [receiveNewsletter, setReceiveNewsletter] = useState(false);
  const [enableNotifications, setEnableNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [gameOptions, setGameOptions] = useState(initialGameOptions);
  const [informOptions, setInformOptions] = useState(initialInformOptions);

  const gamesState = useMemo(() => getGroupState(gameOptions), [gameOptions]);
  const informsState = useMemo(() => getGroupState(informOptions), [informOptions]);

  return (
    <>
      <h1 className="demo-title">CheckBox</h1>
      <div className="checkbox-demo-grid">
        <section className="checkbox-demo-column">
          <h2>Light green</h2>

          <div className="checkbox-demo-group">
            <CheckBox
              label="Acepto términos y condiciones"
              value="terms"
              mode="Light green"
              checked={acceptTerms}
              onCheckedChange={setAcceptTerms}
            />
            <CheckBox
              label="Recibir newsletter"
              value="newsletter"
              mode="Light green"
              checked={receiveNewsletter}
              onCheckedChange={setReceiveNewsletter}
            />
            <CheckBox
              label="Call of Duty bloqueado"
              value="cod-disabled"
              mode="Light green"
              checked
              disabled
            />
          </div>

          <div className="checkbox-demo-divider" />

          <div className="checkbox-demo-group">
            <CheckBox
              label="Seleccionar todos los juegos"
              value="select-all-games"
              mode="Light green"
              checked={gamesState.allSelected}
              indeterminate={gamesState.indeterminate}
              onCheckedChange={(nextChecked) => {
                setGameOptions((current) => updateAllOptions(current, nextChecked));
              }}
            />

            <div className="checkbox-demo-nested">
              {gameOptions.map((option) => (
                <CheckBox
                  key={option.value}
                  label={option.label}
                  value={option.value}
                  mode="Light green"
                  checked={option.checked}
                  disabled={option.disabled}
                  onCheckedChange={(nextChecked) => {
                    setGameOptions((current) =>
                      updateSingleOption(current, option.value, nextChecked),
                    );
                  }}
                />
              ))}
            </div>
          </div>

          <p className="checkbox-demo-summary">
            Seleccionados: {selectedLabels(gameOptions).join(', ') || 'ninguno'}
          </p>
        </section>

        <section className="checkbox-demo-column">
          <h2>Light blue</h2>

          <div className="checkbox-demo-group">
            <CheckBox
              label="Habilitar notificaciones"
              value="notifications"
              mode="Light blue"
              checked={enableNotifications}
              onCheckedChange={setEnableNotifications}
            />
            <CheckBox
              label="Modo oscuro"
              value="dark-mode"
              mode="Light blue"
              checked={darkMode}
              onCheckedChange={setDarkMode}
            />
            <CheckBox
              label="Recordatorios deshabilitados"
              value="reminders-disabled"
              mode="Light blue"
              disabled
            />
          </div>

          <div className="checkbox-demo-divider" />

          <div className="checkbox-demo-group">
            <CheckBox
              label="Todos los informes"
              value="select-all-informs"
              mode="Light blue"
              checked={informsState.allSelected}
              indeterminate={informsState.indeterminate}
              onCheckedChange={(nextChecked) => {
                setInformOptions((current) => updateAllOptions(current, nextChecked));
              }}
            />

            <div className="checkbox-demo-nested">
              {informOptions.map((option) => (
                <CheckBox
                  key={option.value}
                  label={option.label}
                  value={option.value}
                  mode="Light blue"
                  checked={option.checked}
                  disabled={option.disabled}
                  onCheckedChange={(nextChecked) => {
                    setInformOptions((current) =>
                      updateSingleOption(current, option.value, nextChecked),
                    );
                  }}
                />
              ))}
            </div>
          </div>

          <p className="checkbox-demo-summary">
            Seleccionados: {selectedLabels(informOptions).join(', ') || 'ninguno'}
          </p>
        </section>
      </div>
    </>
  );
}

export default CheckBoxDemo;
