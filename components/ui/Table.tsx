// This logic was embedded directly in ArticleContent for simplicity in the single-file output constraint,
// but conceptually represents the TableWrapper component used there.
import React from 'react';

export const TableWrapper: React.FC<{ children: React.ReactNode; title?: string }> = ({ children, title }) => (
  <div className="my-10 overflow-hidden rounded-lg border border-gray-200 shadow-sm">
    {title && <div className="bg-slate-100 px-4 py-3 border-b border-gray-200 font-bold text-slate-700 text-sm uppercase tracking-wide">{title}</div>}
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-gray-700">
        {children}
      </table>
    </div>
  </div>
);