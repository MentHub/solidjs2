import { useLocation, useNavigate, type NavigateOptions } from '@solidjs/router';

export function useNavigateWithQuery() {
  const navigate = useNavigate();
  const location = useLocation();

  return (to: string, options?: Partial<NavigateOptions>) => {
    navigate(`${to}${location.search}`, options);
  };
}
