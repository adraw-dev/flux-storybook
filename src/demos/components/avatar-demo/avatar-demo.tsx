import { Avatar, type AvatarProps } from '@/components';

const avatarModes: AvatarProps['mode'][] = ['Light green', 'Light blue'];
const avatarSizes: AvatarProps['size'][] = ['XXS', 'XS', 'S', 'M', 'L'];
const avatarBackgrounds: AvatarProps['background'][] = [
  'Brand',
  'Image',
  'Grey',
  'Violet',
  'Turquoise',
  'Yellow',
  'Orange',
];

const imageUrl =
  'https://stoconopsistedocs.blob.core.windows.net/ingenieriasoftware/sistem-de-diseno/imagenes%20documentacion/faceAvatar.png';

function handleAvatarClick() {
  console.log('Click avatar');
}

function AvatarDemo() {
  return (
    <>
      <h1 className="demo-title">Avatar</h1>

      <div className="avatar-header-row">
        {avatarModes.map((mode) => (
          <div key={mode} className="avatar-header-col">
            <h2>{mode}</h2>
            <div className="avatar-sizes-row">
              {avatarSizes.map((size) => (
                <strong key={size}>{size}</strong>
              ))}
            </div>
          </div>
        ))}
      </div>

      {avatarBackgrounds.map((background) => (
        <section key={background} className="avatar-section">
          <h4>{background}</h4>
          <div className="avatar-mode-row">
            {avatarModes.map((mode) => (
              <div key={`${background}-${mode}`} className="avatar-grid-col">
                {avatarSizes.map((size) => (
                  <Avatar
                    key={`${mode}-${background}-${size}`}
                    mode={mode}
                    background={background}
                    size={size}
                    initials={size === 'XXS' ? 'E' : 'EV'}
                    imageUrl={background === 'Image' ? imageUrl : ''}
                    isClickable={true}
                    id={`avatar-${mode}-${background}-${size}`}
                    onClickAvatar={handleAvatarClick}
                  />
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

export default AvatarDemo;
