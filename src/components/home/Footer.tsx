import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext, UserContextType } from '../UserProvider';
import { useAuthModal } from '../auth/AuthModalContext';
import styled from 'styled-components';
import { CONTENT_WIDTH, device, font } from '../../styles';
import { IconName, slugs } from '../../utils';
import Icon from '../Icons';

// Multi-column site footer, shared across pages. Link columns route within the
// app or open external data sources; "Duomenų šaltiniai" hrefs match the Figma.
const Footer = () => {
  const navigate = useNavigate();
  const { open: openAuthModal } = useAuthModal();
  const { loggedIn } = useContext<UserContextType>(UserContext);

  return (
    <Wrap>
      <Inner>
        <Brand onClick={() => navigate(slugs.home)}>
          <Icon name={IconName.sidebarLogo} />
        </Brand>

        <Columns>
          <Column>
            <ColTitle>Smalsuolio komanda</ColTitle>
            <ColText>Valstybės tarnautojai, kurie daro daugiau, nei kad prašoma</ColText>
            <ColLink as="a" href="https://govstartup.lt" target="_blank" rel="noreferrer">
              Mūsų komanda
            </ColLink>
          </Column>

          <Column>
            <ColTitle>Pastabos</ColTitle>
            <ColText>
              Jei turi komentarų ar pastabų
              <br />
              Visuomet jų laukiame
            </ColText>
            <ColLink as="a" href="mailto:esu@smalsuolis.lt">
              esu@smalsuolis.lt
            </ColLink>
          </Column>

          <Column>
            <ColTitle>Duomenų šaltiniai</ColTitle>
            <ColLinks>
              <ColLink
                as="a"
                href="https://get.data.gov.lt/datasets/gov/ssva/infostatyba/Statinys"
                target="_blank"
                rel="noreferrer"
              >
                Infostatyba
              </ColLink>
              <ColLink
                as="a"
                href="https://lkmp.alisas.lt/static/mvis-lk-data.geojson.zip"
                target="_blank"
                rel="noreferrer"
              >
                Miško kirtimų leidimai
              </ColLink>
              <ColLink
                as="a"
                href="https://zuvinimas.biip.lt/api/public/fishStockings"
                target="_blank"
                rel="noreferrer"
              >
                Įžuvinimai
              </ColLink>
            </ColLinks>
          </Column>

          <Column>
            <ColTitle>Navigacija</ColTitle>
            <ColLinks>
              <ColLink onClick={() => navigate(slugs.map)}>Žemėlapis</ColLink>
              <ColLink onClick={() => navigate(slugs.stats)}>Statistika</ColLink>
              <ColLink onClick={() => navigate(slugs.about)}>Apie mus</ColLink>
              {!loggedIn && <ColLink onClick={() => openAuthModal('login')}>Prisijungti</ColLink>}
            </ColLinks>
          </Column>
        </Columns>
      </Inner>

      <Copyright>© 2026 Smalsuolis. Visos teisės saugomos.</Copyright>
    </Wrap>
  );
};

export default Footer;

const Wrap = styled.footer`
  width: 100%;
  background: ${({ theme }) => theme.colors.white};
`;

const Inner = styled.div`
  max-width: ${CONTENT_WIDTH};
  margin: 0 auto;
  padding: 42px 32px 0;
  display: grid;
  /* Logo occupies its own first column, top-aligned with the headings. */
  grid-template-columns: 220px 1fr;
  gap: 32px;

  @media ${device.tablet} {
    grid-template-columns: 1fr;
    gap: 42px;
  }

  @media ${device.mobileL} {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 42px 16px 0;
  }
`;

const Brand = styled.div`
  cursor: pointer;
  display: flex;
  align-items: flex-start;

  svg {
    height: 26px;
    width: auto;
  }
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 36px;

  /* Four columns need ~1000px to hold the longest headings; below that they
     break mid-word. */
  @media ${device.tablet} {
    grid-template-columns: repeat(2, 1fr);
  }

  /* Single stacked column on phones — the 2-up grid cramped the longer
     link labels. */
  @media ${device.mobileL} {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ColLink = styled.div`
  ${font('base')};
  color: ${({ theme }) => theme.colors.text.primary};
  cursor: pointer;
  width: fit-content;
  text-decoration: none;
`;

// The design keeps the column headings and the two contact links at full
// black, and drops every navigational/source link to 64%.
const ColLinks = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  ${ColLink} {
    color: ${({ theme }) => theme.colors.grey[650]};
  }
`;

const ColTitle = styled.div`
  ${font('xl')};
  color: ${({ theme }) => theme.colors.text.primary};
`;

const ColText = styled.div`
  ${font('base')};
  color: ${({ theme }) => theme.colors.grey[650]};
`;

const Copyright = styled.div`
  max-width: ${CONTENT_WIDTH};
  margin: 0 auto;
  padding: 62px 32px 32px;
  ${font('base')};
  color: ${({ theme }) => theme.colors.text.primary};

  @media ${device.mobileL} {
    padding: 42px 16px 24px;
  }
`;
