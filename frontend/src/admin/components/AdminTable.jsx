import { Inbox } from "lucide-react";

const AdminTable = ({
  columns = [],
  data = [],
  loading = false,
  emptyMessage = "No records found.",
  renderActions,
  rowKey = "id",
}) => {
  if (loading) {
    return (
      <div className="rounded-2xl border border-[#E5EAF0] bg-white p-12 text-center">
        <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#E5EAF0] border-t-[#0CA6B7]" />

        <p className="mt-4 text-sm text-[#536B89]">
          Loading records...
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white">

      <div className="overflow-x-auto">

        <table className="w-full min-w-[650px] text-left">

          <thead className="bg-[#F7FAFC]">

            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#536B89]"
                >
                  {column.label}
                </th>
              ))}

              {renderActions && (
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-wider text-[#536B89]">
                  Actions
                </th>
              )}
            </tr>

          </thead>

          <tbody className="divide-y divide-[#E5EAF0]">

            {data.length > 0 ? (
              data.map((row, index) => (
                <tr
                  key={row[rowKey] ?? index}
                  className="transition hover:bg-[#F7FAFC]"
                >

                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="px-5 py-4 text-sm text-[#536B89]"
                    >
                      {column.render
                        ? column.render(row)
                        : row[column.key] ?? "-"}
                    </td>
                  ))}

                  {renderActions && (
                    <td className="px-5 py-4">
                      {renderActions(row)}
                    </td>
                  )}

                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (renderActions ? 1 : 0)}
                  className="px-5 py-16 text-center"
                >
                  <Inbox
                    size={35}
                    className="mx-auto text-[#AAB8C7]"
                  />

                  <p className="mt-3 text-sm font-medium text-[#536B89]">
                    {emptyMessage}
                  </p>
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default AdminTable;