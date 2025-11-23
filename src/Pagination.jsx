import React, { useState } from "react";

function PaginationExample() {
  const items = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`);

  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const start = (page - 1) * itemsPerPage;
  const currentItems = items.slice(start, start + itemsPerPage);

  const totalPages = Math.ceil(items.length / itemsPerPage);

  return (
    <div>
      <h3>Pagination</h3>

      {currentItems.map((item) => (
        <p key={item}>{item}</p>
      ))}

      <div>
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Prev
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default PaginationExample;
