import { readFileSync } from 'fs';
import handlebars from 'handlebars';
import { NAME, NIM } from './config.js';

const { compile } = handlebars;

export const getEmailTemplate = (title,filename) => {
  const source = readFileSync('./template.hbs', 'utf-8');
  const compiledTemplate = compile(source);
  return compiledTemplate({
    name: NAME,
    nim: NIM,
    title,
    filename,
  });
};