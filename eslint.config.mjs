import { FlatCompat } from '@eslint/eslintrc';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const compat = new FlatCompat({ baseDirectory: path.dirname(fileURLToPath(import.meta.url)) });
const configs = [...compat.extends('next/core-web-vitals', 'next/typescript')];
export default [{ ignores: ['.next/**', 'node_modules/**', 'next-env.d.ts', 'coverage/**', 'out/**'] }, ...configs];
