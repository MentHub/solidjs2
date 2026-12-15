import { AppStore } from '@app/data/store/App.store';
import { flagUrl } from '@app/utils/flagUrl';
import { countryIsdList, CountryIsdData } from '@config/intl';
import {
  Component,
  createSignal,
  css,
  For,
  onBrowser,
  Portal,
  Show,
} from '@config/solidjs';
import { FormError } from './FormError';

export const InputPhone: Component<{
  value?: TPhone;
  error?: string;
  id?: string;
  onChange: (phone: TPhone) => void;
}> = (props) => {
  const { appStore } = AppStore;

  const [isOpen, setIsOpen] = createSignal(false);
  const [search, setSearch] = createSignal('');
  const [pickerStyle, setPickerStyle] = createSignal<{
    top?: number;
    bottom?: number;
    left: number;
    width: number;
    maxHeight: number;
  }>();
  let inputPhoneRef: HTMLElement | undefined;
  let pickerRef: HTMLElement | undefined;

  const updatePickerPosition = () => {
    const rect = inputPhoneRef?.getBoundingClientRect();
    if (!rect) return;

    const gap = 4;
    const viewportPadding = 8;
    const spaceBelow = window.innerHeight - rect.bottom - gap - viewportPadding;
    const spaceAbove = rect.top - gap - viewportPadding;
    const openAbove = spaceBelow < 200 && spaceAbove > spaceBelow;
    const maxHeight = Math.min(
      350,
      Math.max(120, openAbove ? spaceAbove : spaceBelow)
    );
    const left = Math.max(viewportPadding, rect.left);

    setPickerStyle({
      ...(openAbove
        ? { bottom: window.innerHeight - rect.top + gap }
        : { top: rect.bottom + gap }),
      left,
      width: Math.max(
        0,
        Math.min(rect.width, window.innerWidth - left - viewportPadding)
      ),
      maxHeight,
    });
  };

  const toggleOpen = () => {
    if (!isOpen()) updatePickerPosition();
    setIsOpen(!isOpen());
  };
  const handleScroll = () => {
    if (isOpen()) updatePickerPosition();
  };
  const handleResize = () => {
    if (isOpen()) updatePickerPosition();
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const activeElement = document.activeElement as HTMLElement | null;
    if (activeElement && inputPhoneRef?.contains(activeElement)) return;

    setIsOpen(false);
  };
  const handleClickOutside = (e: MouseEvent) => {
    if (!isOpen()) return;
    const target = e.target as Node;
    if (inputPhoneRef?.contains(target) || pickerRef?.contains(target)) {
      return;
    }
    setIsOpen(false);
  };
  onBrowser(() => {
    window.addEventListener('resize', handleResize);
    document.addEventListener('scroll', handleScroll, true);
    document.addEventListener('click', handleClickOutside);
    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('scroll', handleScroll, true);
      document.removeEventListener('click', handleClickOutside);
    };
  });

  const isdData = () => countryIsdList(appStore.state.i18n.language);

  const selectedCountry = () =>
    isdData().find(
      (c) => c.cc === (props.value?.cc || appStore.state.user?.country)
    ) || isdData()[0];

  const filteredCountries = () => {
    const searchTerms = search()
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (!searchTerms.length) return isdData();

    return isdData().filter((c) => {
      const country = c.country.toLowerCase();
      const cc = c.cc.toLowerCase();
      const isd = String(c.isd);

      return searchTerms.every(
        (term) =>
          country.includes(term) || cc.includes(term) || isd.includes(term)
      );
    });
  };

  const handleSelect = (country: CountryIsdData) => {
    props.onChange({
      cc: country.cc,
      isd: +country.isd,
      phone: props.value?.phone || '',
    });
    setIsOpen(false);
    setSearch('');
  };

  return (
    <>
      <inputphone
        ref={(el) => (inputPhoneRef = el)}
        class={css({
          display: 'flex',
          alignItems: 'stretch',
          width: '100%',
          minWidth: 0,
          position: 'relative',
          overflow: 'visible',
          zIndex: 1001,
          border: '1px solid #ddd',
          borderRadius: '6px',
          backgroundColor: '#fff',
          boxSizing: 'border-box',
          selectisd: {
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            justifyContent: 'flex-start',
            padding: '0 8px',
            border: 'none',
            borderRight: '1px solid #ddd',
            cursor: 'pointer',
            backgroundColor: '#fff',
            fontSize: '14px',
            flexShrink: 0,
            width: 'auto',
            minWidth: '94px',
            height: '36px',
            boxSizing: 'border-box',
            img: {
              width: '24px',
              height: 'auto',
              display: 'block',
              flexShrink: 0,
            },
            isd: { color: '#333', whiteSpace: 'nowrap' },
            arrow: {
              width: '7px',
              height: '7px',
              marginLeft: 'auto',
              borderRight: '1.5px solid #333',
              borderBottom: '1.5px solid #333',
              boxSizing: 'border-box',
            },
          },
          input: {
            flex: 1,
            minWidth: 0,
            height: '36px',
            boxSizing: 'border-box',
            border: 'none',
            borderRadius: '0',
            padding: '0 12px',
            fontSize: '14px',
            outline: 'none',
            backgroundColor: 'transparent',
          },
        })}
      >
        <selectisd onClick={toggleOpen}>
          <img src={flagUrl(selectedCountry().cc)} alt={selectedCountry().cc} />
          <isd>+{selectedCountry().isd}</isd>
          <arrow
            aria-hidden='true'
            style={{
              transform: isOpen() ? 'rotate(-135deg)' : 'rotate(45deg)',
              'margin-top': isOpen() ? '4px' : '-4px',
            }}
          />
        </selectisd>
        <input
          id={props.id}
          type='text'
          placeholder='Enter phone number'
          value={props.value?.phone || ''}
          onInput={(e) =>
            props.onChange({
              cc: selectedCountry().cc,
              isd: +selectedCountry().isd,
              phone: e.currentTarget.value,
            })
          }
        />
        <Show when={isOpen()}>
          <Portal>
            <isdpicker
              ref={(el) => (pickerRef = el)}
              class={css({
                position: 'fixed',
                boxSizing: 'border-box',
                backgroundColor: '#fff',
                border: '1px solid #ddd',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                zIndex: 1200,
                overflowY: 'auto',
                overflowX: 'hidden',
                isdsearch: {
                  padding: '8px',
                  position: 'sticky',
                  top: 0,
                  backgroundColor: '#fff',
                  zIndex: 1,
                  input: {
                    width: '100%',
                    margin: 0,
                    padding: '6px 10px',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '14px',
                    outline: 'none',
                    boxSizing: 'border-box',
                  },
                },
                isdlist: {
                  overflowY: 'auto',
                  countrycodeitem: {
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 12px',
                    cursor: 'pointer',
                    '&:hover': { backgroundColor: '#f5f5f5' },
                    img: { width: '24px', height: 'auto', display: 'block' },
                    isd: { color: '#666', fontSize: '13px' },
                    country: { flex: 1, fontSize: '14px' },
                  },
                },
              })}
              style={{
                top:
                  pickerStyle()?.top !== undefined
                    ? `${pickerStyle()!.top}px`
                    : undefined,
                bottom:
                  pickerStyle()?.bottom !== undefined
                    ? `${pickerStyle()!.bottom}px`
                    : undefined,
                left: `${pickerStyle()?.left ?? 0}px`,
                width: `${pickerStyle()?.width ?? 0}px`,
                'max-height': `${pickerStyle()?.maxHeight ?? 350}px`,
              }}
            >
              <isdsearch>
                <input
                  type='text'
                  placeholder='Search country...'
                  value={search()}
                  onInput={(e) => setSearch(e.currentTarget.value)}
                  autofocus
                />
              </isdsearch>
              <isdlist>
                <For each={filteredCountries()}>
                  {(country) => (
                    <countrycodeitem onClick={() => handleSelect(country)}>
                      <img src={flagUrl(country.cc)} alt={country.cc} />
                      <country>
                        {country.country} ({country.cc})
                      </country>
                      <isd>+{country.isd}</isd>
                    </countrycodeitem>
                  )}
                </For>
              </isdlist>
            </isdpicker>
          </Portal>
        </Show>
      </inputphone>
      <FormError error={props.error} />
    </>
  );
};
