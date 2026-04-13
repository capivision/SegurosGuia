import { articles_part1 as part1 } from './articles_part1';
import { articles_part2 as part2 } from './articles_part2';
import { articles_part3 as part3 } from './articles_part3';
import { articles_part4 as part4 } from './articles_part4';
import { articles_part5 as part5 } from './articles_part5';
import { articles_part6 as part6 } from './articles_part6';
import { Article } from '../types';

export const articles: Article[] = [
  ...part1,
  ...part2,
  ...part3,
  ...part4,
  ...part5,
  ...part6
];
