import { ErrorScreenBlock } from '@app/view/theme/ErrorScreenBlock';
import { useNavigate } from '@config/solidjs';
import noUsernameImage from './media/no-username.png';

export const NoUserErrorScreen = () => {
  const navigate = useNavigate();

  return (
    <ErrorScreenBlock
      data={{
        title: 'This username is available , <br/> make it yours.',
        buttonText: 'Sign up',
        image: noUsernameImage,
      }}
      onButtonClick={() => navigate('/app')}
    />
  );
};
