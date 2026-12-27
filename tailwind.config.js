/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFDF9',
          100: '#FFF8EE',
          200: '#F8EDE0',
          300: '#EFE0CD',
          400: '#DFC9AE',
        },
        cocoa: {
          900: '#423026',
          700: '#654D3E',
          600: '#795F50',
          500: '#8E7363',
          400: '#AD9485',
        },
        peach: {
          50: '#FFF2EB',
          100: '#FFE0D1',
          200: '#FCC9B2',
          300: '#F9B190',
          400: '#F59A6E',
          500: '#EC7E4C',
          600: '#D96634',
        },
        honey: {
          100: '#FFF3CE',
          400: '#F8C65B',
          500: '#EEA92F',
        },
        berry: {
          100: '#FFE4E8',
          400: '#F48296',
          500: '#E55B75',
        },
        sage: {
          100: '#E2F5EB',
          400: '#68BC91',
          500: '#469F72',
        },
      },
      fontFamily: {
        sans: [
          '"Gowun Dodum"',
          '"Pretendard Variable"',
          'Pretendard',
          '"Apple SD Gothic Neo"',
          '"Malgun Gothic"',
          'system-ui',
          'sans-serif',
        ],
        display: [
          '"Jua"',
          '"Gowun Dodum"',
          '"Apple SD Gothic Neo"',
          '"Malgun Gothic"',
          'sans-serif',
        ],
      },
      boxShadow: {
        soft: '0 6px 20px -6px rgba(96, 65, 42, 0.12), 0 2px 6px -2px rgba(96, 65, 42, 0.06)',
        card: '0 10px 30px -12px rgba(102, 68, 44, 0.14), 0 1px 3px rgba(102, 68, 44, 0.05)',
        float: '0 14px 36px -10px rgba(82, 52, 32, 0.22)',
      },
    },
  },
  plugins: [],
};
