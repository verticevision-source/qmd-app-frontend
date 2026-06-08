const DataTable = ({ columns, data, loading, emptyMessage = 'Nenhum item encontrado' }) => {
  if (loading) {
    return <div className="card p-6 space-y-3">{[1,2,3,4].map(i => <div key={i} className="h-10 bg-gray-100 rounded-lg animate-pulse" />)}</div>;
  }
  if (!data || data.length === 0) {
    return <div className="card p-10 text-center text-gray-400 text-sm">{emptyMessage}</div>;
  }
  return (
    <div className="card overflow-x-auto" padding="false">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-100 bg-gray-50/50">
            {columns.map(col => (
              <th key={col.key} className="text-left px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wide whitespace-nowrap">{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={row.id || i} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
              {columns.map(col => (
                <td key={col.key} className="px-4 py-3 text-gray-700 align-middle">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
