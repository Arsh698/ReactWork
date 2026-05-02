export const CORE_CONCEPTS = [
  {
    title: 'Components',
    description:
      'The core UI building block - compose the user interface by combining multiple components.',
    image: 'https://via.placeholder.com/150',
  },
  {
    title: 'JSX',
    description:
      'A syntax extension that lets you write HTML-like markup inside JavaScript.',
    image: 'https://via.placeholder.com/150',
  },
  {
    title: 'Props',
    description:
      'Data passed into components to make them reusable and configurable.',
    image: 'https://via.placeholder.com/150',
  },
  {
    title: 'State',
    description:
      'Data managed by a component that can change over time and update the UI.',
    image: 'https://via.placeholder.com/150',
  },
];

export const EXAMPLES = {
  components: {
    title: 'Components',
    description:
      'Components are reusable building blocks that let you split the UI into independent pieces.',
    code: `
function Welcome() {
  return <h1>Hello React!</h1>;
}
`,
  },
  jsx: {
    title: 'JSX',
    description:
      'JSX lets you write HTML-like code inside JavaScript, which React then renders to the page.',
    code: `
const element = <h1>Hello JSX!</h1>;
`,
  },
  props: {
    title: 'Props',
    description:
      'Props are used to pass data from one component to another component.',
    code: `
function User({ name }) {
  return <p>Hello, {name}</p>;
}
`,
  },
  state: {
    title: 'State',
    description:
      'State lets a component remember information and update the screen when that information changes.',
    code: `
const [count, setCount] = useState(0);
`,
  },
};