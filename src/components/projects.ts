export type StyleGroup = 'Organic' | 'Luminous' | 'Geometric' | 'Digital'

export type Project = {
  index: string
  name: string
  style: StyleGroup
  titleColor: string
  url: string
  media: string
  mobileMedia?: string
  video?: string
  mobileVideo?: string
  artwork?: 'pa-sprig'
  tagline?: string
}

// Ordered by style.
export const PROJECTS: Project[] = [
  { index: '01', name: 'nature', style: 'Organic', titleColor: '#557923', url: 'https://nat-psi-ten.vercel.app/', media: 'project-nature', mobileMedia: 'project-nature-mobile', video: 'project-nature', mobileVideo: 'project-nature-mobile', tagline: 'A quiet site shaped by the veins of a leaf.' },
  { index: '02', name: 'Studio Viu', style: 'Organic', titleColor: '#b83628', url: 'https://viu-chi.vercel.app/', media: 'project-viu', mobileMedia: 'project-viu-mobile', video: 'project-viu', mobileVideo: 'project-viu-mobile', tagline: 'Colour blooming like ink in water.' },
  { index: '03', name: 'LOYAL', style: 'Organic', titleColor: '#2d789a', url: 'https://loyal-omega-nine.vercel.app/', media: 'project-loyal', video: 'project-loyal' },
  { index: '04', name: 'hoon', style: 'Organic', titleColor: '#6c6d64', url: 'https://hoon-woad.vercel.app/', media: 'project-hoon', mobileMedia: 'project-hoon-mobile', video: 'project-hoon', mobileVideo: 'project-hoon-mobile' },
  { index: '05', name: 'pa', style: 'Organic', titleColor: '#96672b', url: 'https://suy-mauve.vercel.app/', media: 'project-pa', mobileMedia: 'project-pa-mobile', artwork: 'pa-sprig' },
  { index: '06', name: 'tqmcoffee', style: 'Organic', titleColor: '#141513', url: 'https://tqmcoffee.vercel.app/', media: 'project-tqmcoffee', mobileMedia: 'project-tqmcoffee-mobile', video: 'project-tqmcoffee', mobileVideo: 'project-tqmcoffee-mobile', tagline: 'A coffee brand told in the dark, bean by bean.' },
  { index: '07', name: 'sss', style: 'Organic', titleColor: '#6f6f6f', url: 'https://sss-rho-liart.vercel.app/', media: 'project-sss', mobileMedia: 'project-sss-mobile', video: 'project-sss', mobileVideo: 'project-sss-mobile' },
  { index: '08', name: 'gre', style: 'Organic', titleColor: '#736f5d', url: 'https://gre-black-two.vercel.app/', media: 'project-gre', mobileMedia: 'project-gre-mobile', video: 'project-gre', mobileVideo: 'project-gre-mobile' },
  { index: '09', name: 'TM', style: 'Organic', titleColor: '#6e6e6e', url: 'https://tm-ruddy.vercel.app/', media: 'project-tm', mobileMedia: 'project-tm-mobile', video: 'project-tm', mobileVideo: 'project-tm-mobile' },
  { index: '10', name: 'colors', style: 'Organic', titleColor: '#1c4074', url: 'https://colors-jade-mu.vercel.app/', media: 'project-colors', mobileMedia: 'project-colors-mobile', video: 'project-colors', mobileVideo: 'project-colors-mobile' },
  { index: '11', name: 'biyuin', style: 'Organic', titleColor: '#6e6e6e', url: 'https://biyuin.vercel.app/', media: 'project-biyuin', mobileMedia: 'project-biyuin-mobile', video: 'project-biyuin', mobileVideo: 'project-biyuin-mobile' },
  { index: '12', name: 'tierra', style: 'Organic', titleColor: '#b05733', url: 'https://tierra-lac.vercel.app/', media: 'project-tierra', mobileMedia: 'project-tierra-mobile', video: 'project-tierra', mobileVideo: 'project-tierra-mobile' },
  { index: '13', name: 'texture', style: 'Organic', titleColor: '#5b769e', url: 'https://texture-gamma.vercel.app/', media: 'project-texture', mobileMedia: 'project-texture-mobile', video: 'project-texture', mobileVideo: 'project-texture-mobile', tagline: 'Ice, marble and fields, each word tinted by what lies beneath.' },
  { index: '14', name: 'sand', style: 'Organic', titleColor: '#7d7157', url: 'https://sand-nine-kohl.vercel.app/', media: 'project-sand', mobileMedia: 'project-sand-mobile', video: 'project-sand', mobileVideo: 'project-sand-mobile', tagline: 'Sand on a light table, folding around a single point of light.' },
  { index: '15', name: 'nun', style: 'Organic', titleColor: '#6a6798', url: 'https://nun-henna.vercel.app/', media: 'project-nun', mobileMedia: 'project-nun-mobile', video: 'project-nun', mobileVideo: 'project-nun-mobile', tagline: 'A pastel moon on midnight paper, forming, breathing and dissolving in a loop.' },
  { index: '16', name: 'look', style: 'Luminous', titleColor: '#94662b', url: 'https://look-liart-one.vercel.app/', media: 'project-look', mobileMedia: 'project-look-mobile', video: 'project-look', mobileVideo: 'project-look-mobile' },
  { index: '17', name: 'Memoria', style: 'Luminous', titleColor: '#7b6f24', url: 'https://cosmos-carboncillo.vercel.app/', media: 'project-memoria', video: 'project-memoria' },
  { index: '18', name: 'Solar', style: 'Luminous', titleColor: '#6e7173', url: 'https://solar-three-phi.vercel.app/', media: 'project-solar', mobileMedia: 'project-solar-mobile', video: 'project-solar', mobileVideo: 'project-solar-mobile', tagline: 'A paper cloud that rains small labels.' },
  { index: '19', name: 'mimo', style: 'Luminous', titleColor: '#0e0e0e', url: 'https://mimo-topaz.vercel.app/', media: 'project-mimo', mobileMedia: 'project-mimo-mobile', video: 'project-mimo', mobileVideo: 'project-mimo-mobile' },
  { index: '20', name: 'ria', style: 'Luminous', titleColor: '#a45d2f', url: 'https://ria-blue.vercel.app/', media: 'project-ria', mobileMedia: 'project-ria-mobile', video: 'project-ria', mobileVideo: 'project-ria-mobile' },
  { index: '21', name: 'elipse', style: 'Luminous', titleColor: '#6b7272', url: 'https://elipse-gilt.vercel.app/', media: 'project-elipse', mobileMedia: 'project-elipse-mobile', video: 'project-elipse', mobileVideo: 'project-elipse-mobile' },
  { index: '22', name: 'simple', style: 'Geometric', titleColor: '#6b7159', url: 'https://simple-umber-delta.vercel.app/', media: 'project-simple', mobileMedia: 'project-simple-mobile', video: 'project-simple', mobileVideo: 'project-simple-mobile' },
  { index: '23', name: 'BRUK', style: 'Geometric', titleColor: '#040404', url: 'https://bruk-psi.vercel.app/', media: 'project-bruk', mobileMedia: 'project-bruk-mobile', video: 'project-bruk', mobileVideo: 'project-bruk-mobile' },
  { index: '24', name: 'brut', style: 'Geometric', titleColor: '#1b779e', url: 'https://brut-ten.vercel.app/', media: 'project-brut', mobileMedia: 'project-brut-mobile', video: 'project-brut', mobileVideo: 'project-brut-mobile' },
  { index: '25', name: 'rantt', style: 'Geometric', titleColor: '#373735', url: 'https://rantt.vercel.app/', media: 'project-rantt', mobileMedia: 'project-rantt-mobile', video: 'project-rantt', mobileVideo: 'project-rantt-mobile' },
  { index: '26', name: 'geo', style: 'Geometric', titleColor: '#6a7076', url: 'https://geo-theta-two.vercel.app/', media: 'project-geo', mobileMedia: 'project-geo-mobile', video: 'project-geo', mobileVideo: 'project-geo-mobile' },
  { index: '27', name: 'Still', style: 'Geometric', titleColor: '#102636', url: 'https://nav-umber-beta.vercel.app/', media: 'project-still', mobileMedia: 'project-still-mobile' },
  { index: '28', name: 'aci', style: 'Geometric', titleColor: '#6f6f6f', url: 'https://aci-azure.vercel.app/', media: 'project-aci', mobileMedia: 'project-aci-mobile', video: 'project-aci', mobileVideo: 'project-aci-mobile' },
  { index: '29', name: 'pixel', style: 'Geometric', titleColor: '#496bca', url: 'https://pixel-ruddy-one.vercel.app/', media: 'project-pixel', mobileMedia: 'project-pixel-mobile', video: 'project-pixel', mobileVideo: 'project-pixel-mobile' },
  { index: '30', name: 'espo', style: 'Geometric', titleColor: '#3472b4', url: 'https://espo-jet.vercel.app/', media: 'project-espo', mobileMedia: 'project-espo-mobile', video: 'project-espo', mobileVideo: 'project-espo-mobile' },
  { index: '31', name: 'loft', style: 'Geometric', titleColor: '#667622', url: 'https://loft-orpin.vercel.app/', media: 'project-loft', mobileMedia: 'project-loft-mobile', video: 'project-loft', mobileVideo: 'project-loft-mobile' },
  { index: '32', name: 'dust', style: 'Geometric', titleColor: '#173b51', url: 'https://dust-silk.vercel.app/', media: 'project-dust', mobileMedia: 'project-dust-mobile', video: 'project-dust', mobileVideo: 'project-dust-mobile' },
  { index: '33', name: 'XIT', style: 'Digital', titleColor: '#707070', url: 'https://xit-nu.vercel.app/', media: 'project-xit', video: 'project-xit' },
  { index: '34', name: 'CRETE', style: 'Digital', titleColor: '#707070', url: 'https://crete-two.vercel.app/', media: 'project-crete', mobileMedia: 'project-crete-mobile', video: 'project-crete', mobileVideo: 'project-crete-mobile', tagline: 'Connect the dots until the idea shows itself.' },
  { index: '35', name: 'turnsa', style: 'Digital', titleColor: '#060707', url: 'https://turnsa.vercel.app/', media: 'project-turnsa', mobileMedia: 'project-turnsa-mobile', video: 'project-turnsa', mobileVideo: 'project-turnsa-mobile' },
  { index: '36', name: 'teller', style: 'Digital', titleColor: '#25797f', url: 'https://teller-iota.vercel.app/', media: 'project-teller', mobileMedia: 'project-teller-mobile', video: 'project-teller', mobileVideo: 'project-teller-mobile' },
  { index: '37', name: 'brian', style: 'Digital', titleColor: '#0e0e0e', url: 'https://brian-eta.vercel.app/', media: 'project-brian', mobileMedia: 'project-brian-mobile', video: 'project-brian', mobileVideo: 'project-brian-mobile' },
  { index: '38', name: 'oi', style: 'Digital', titleColor: '#a55d30', url: 'https://oi-nine-mu.vercel.app/', media: 'project-oi', mobileMedia: 'project-oi-mobile', video: 'project-oi', mobileVideo: 'project-oi-mobile' },
  { index: '39', name: 'situ', style: 'Digital', titleColor: '#727066', url: 'https://situ-mocha.vercel.app/', media: 'project-situ', mobileMedia: 'project-situ-mobile', video: 'project-situ', mobileVideo: 'project-situ-mobile' },
  { index: '40', name: 'adore', style: 'Digital', titleColor: '#707070', url: 'https://adore-opal-five.vercel.app/', media: 'project-adore', mobileMedia: 'project-adore-mobile', video: 'project-adore', mobileVideo: 'project-adore-mobile' },
  { index: '41', name: 'butterfly', style: 'Digital', titleColor: '#707070', url: 'https://butterfly-lilac-alpha.vercel.app/', media: 'project-butterfly', mobileMedia: 'project-butterfly-mobile', video: 'project-butterfly', mobileVideo: 'project-butterfly-mobile' },
  { index: '42', name: 'absolute', style: 'Digital', titleColor: '#6e1c22', url: 'https://absolute-dun.vercel.app/', media: 'project-absolute', mobileMedia: 'project-absolute-mobile', video: 'project-absolute', mobileVideo: 'project-absolute-mobile' },
  { index: '43', name: 'people', style: 'Digital', titleColor: '#74706c', url: 'https://people-two-nu.vercel.app/', media: 'project-people', mobileMedia: 'project-people-mobile', video: 'project-people', mobileVideo: 'project-people-mobile', tagline: 'Every stranger carries a story the city never hears.' },
]

export function getProjectByName(name: string): Project {
  const project = PROJECTS.find((candidate) => candidate.name === name)
  if (!project) throw new Error(`projects: project "${name}" is missing`)
  return project
}

// The rows of the home, in page order.
const FEATURED_NAMES = ['nature', 'Studio Viu', 'tqmcoffee', 'Solar', 'people', 'CRETE']

export const FEATURED_PROJECTS: Project[] = FEATURED_NAMES.map(getProjectByName)

export const STYLE_GROUPS: StyleGroup[] = ['Organic', 'Luminous', 'Geometric', 'Digital']

export function projectTitle(project: Project): string {
  return project.tagline ? `${project.name}. ${project.tagline}` : project.name
}
