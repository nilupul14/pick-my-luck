import { useMemo, useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import NumberGrid from './components/NumberGrid'
import './App.css'

const TOTAL_PAGES = 5
const MAX_SELECTIONS_PER_CLIENT = 5

function createPage() {
  return {
    draftName: '',
    draftSelectedNumbers: new Set(),
    editingClientId: null,
    clients: [],
  }
}

function formatNumber(number) {
  return number.toString().padStart(2, '0')
}

function App() {
  const [pages, setPages] = useState(() =>
    Array.from({ length: TOTAL_PAGES }, () => createPage()),
  )
  const [currentPage, setCurrentPage] = useState(0)

  const numbers = useMemo(() => Array.from({ length: 100 }, (_, index) => index), [])
  const currentSheet = pages[currentPage]
  const selectedNumbers = currentSheet.draftSelectedNumbers
  const currentClientName = currentSheet.draftName
  const isEditingClient = currentSheet.editingClientId !== null
  const selectionLimitReached = selectedNumbers.size >= MAX_SELECTIONS_PER_CLIENT
  const canAddClient = currentClientName.trim().length > 0 && selectedNumbers.size > 0
  const selectedList = useMemo(
    () => Array.from(selectedNumbers).sort((a, b) => a - b),
    [selectedNumbers],
  )
  const reservedNumbers = useMemo(
    () =>
      new Set(
        currentSheet.clients
          .filter((client) => client.id !== currentSheet.editingClientId)
          .flatMap((client) => client.numbers),
      ),
    [currentSheet.clients, currentSheet.editingClientId],
  )
  const clientSummaries = useMemo(
    () => currentSheet.clients,
    [currentSheet.clients],
  )

  function updateClientName(name) {
    setPages((currentPages) =>
      currentPages.map((page, pageIndex) =>
        pageIndex === currentPage ? { ...page, draftName: name } : page,
      ),
    )
  }

  function toggleNumber(number) {
    setPages((currentPages) =>
      currentPages.map((page, pageIndex) => {
        if (pageIndex !== currentPage) {
          return page
        }

        const reservedNumbersForPage = new Set(
          page.clients
            .filter((client) => client.id !== page.editingClientId)
            .flatMap((client) => client.numbers),
        )

        if (reservedNumbersForPage.has(number)) {
          return page
        }

        const nextSelection = new Set(page.draftSelectedNumbers)

        if (nextSelection.has(number)) {
          nextSelection.delete(number)
        } else if (nextSelection.size < MAX_SELECTIONS_PER_CLIENT) {
          nextSelection.add(number)
        } else {
          return page
        }

        return {
          ...page,
          draftSelectedNumbers: nextSelection,
        }
      }),
    )
  }

  function addClientPick() {
    if (!canAddClient) {
      return
    }

    setPages((currentPages) =>
      currentPages.map((page, pageIndex) => {
        if (pageIndex !== currentPage) {
          return page
        }

        const clientName = page.draftName.trim()
        const clientNumbers = Array.from(page.draftSelectedNumbers).sort(
          (a, b) => a - b,
        )

        return {
          ...page,
          draftName: '',
          draftSelectedNumbers: new Set(),
          editingClientId: null,
          clients: page.editingClientId
            ? page.clients.map((client) =>
                client.id === page.editingClientId
                  ? { ...client, name: clientName, numbers: clientNumbers }
                  : client,
              )
            : [
                ...page.clients,
                {
                  id: crypto.randomUUID(),
                  name: clientName,
                  numbers: clientNumbers,
                },
              ],
        }
      }),
    )
  }

  function editClient(clientId) {
    setPages((currentPages) =>
      currentPages.map((page, pageIndex) => {
        if (pageIndex !== currentPage) {
          return page
        }

        const clientToEdit = page.clients.find((client) => client.id === clientId)

        if (!clientToEdit) {
          return page
        }

        return {
          ...page,
          draftName: clientToEdit.name,
          draftSelectedNumbers: new Set(clientToEdit.numbers),
          editingClientId: clientId,
        }
      }),
    )
  }

  function deleteClient(clientId) {
    setPages((currentPages) =>
      currentPages.map((page, pageIndex) => {
        if (pageIndex !== currentPage) {
          return page
        }

        const isDeletingEditedClient = page.editingClientId === clientId

        return {
          ...page,
          draftName: isDeletingEditedClient ? '' : page.draftName,
          draftSelectedNumbers: isDeletingEditedClient
            ? new Set()
            : page.draftSelectedNumbers,
          editingClientId: isDeletingEditedClient ? null : page.editingClientId,
          clients: page.clients.filter((client) => client.id !== clientId),
        }
      }),
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-rose-50 to-emerald-50 px-3 py-6 text-slate-950 sm:px-6 lg:px-8">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
            Admin dashboard
          </p>
          <h1 className="mt-2 text-4xl font-black tracking-normal text-slate-950 sm:text-5xl">
            දවසේ සීට්ටුව
          </h1>
          <p className="mt-2 text-base font-medium text-slate-600 sm:text-lg">
            ඔබගේ වාසනාවන්ත අංකය තෝරන්න
          </p>
        </header>

        <section className="rounded-lg border border-white/80 bg-white/75 p-4 shadow-xl shadow-slate-200/70 backdrop-blur sm:p-6">
          <div className="mb-4 flex flex-col gap-3 rounded-lg bg-white/80 p-3 shadow-sm ring-1 ring-slate-200 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-bold text-slate-600">
                Sheet {currentPage + 1} of {TOTAL_PAGES} · 00-99
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-400">
                Add client picks to this sheet. Each client can pick up to{' '}
                {MAX_SELECTIONS_PER_CLIENT} numbers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {pages.map((page, pageIndex) => (
                <button
                  key={pageIndex}
                  type="button"
                  aria-current={currentPage === pageIndex ? 'page' : undefined}
                  onClick={() => setCurrentPage(pageIndex)}
                  className={[
                    'relative h-10 w-10 rounded-md text-sm font-black transition focus:outline-none focus:ring-4 focus:ring-cyan-200',
                    currentPage === pageIndex
                      ? 'bg-cyan-600 text-white shadow-md shadow-cyan-200'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200',
                  ].join(' ')}
                >
                  {pageIndex + 1}
                  {page.clients.length > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-md bg-rose-500 px-1 text-[10px] font-black leading-none text-white ring-2 ring-white">
                      {page.clients.length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4 rounded-lg bg-white/85 p-4 text-left shadow-sm ring-1 ring-slate-200">
            <label
              htmlFor="client-name"
              className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500"
            >
              Name
            </label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                id="client-name"
                type="text"
                value={currentClientName}
                onChange={(event) => updateClientName(event.target.value)}
                placeholder={`Client ${clientSummaries.length + 1}`}
                className="min-w-0 flex-1 rounded-md border border-slate-200 bg-white px-3 py-3 text-base font-semibold text-slate-950 outline-none transition placeholder:text-slate-300 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
              />
              <button
                type="button"
                onClick={addClientPick}
                disabled={!canAddClient}
                className="rounded-md bg-cyan-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-100 transition hover:-translate-y-0.5 hover:bg-cyan-700 focus:outline-none focus:ring-4 focus:ring-cyan-200 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none disabled:hover:translate-y-0"
              >
                {isEditingClient ? 'Save' : 'Add'}
              </button>
            </div>
            {selectionLimitReached ? (
              <p className="mt-2 text-sm font-semibold text-rose-600">
                This client already has {MAX_SELECTIONS_PER_CLIENT} numbers. Remove one
                to select another.
              </p>
            ) : currentClientName.trim().length === 0 && selectedNumbers.size > 0 ? (
              <p className="mt-2 text-sm font-semibold text-rose-600">
                Enter a name before adding this client's picks.
              </p>
            ) : (
              <p className="mt-2 text-sm font-medium text-slate-500">
                {selectedNumbers.size}/{MAX_SELECTIONS_PER_CLIENT} selected for this
                client.
              </p>
            )}
          </div>

          <NumberGrid
            numbers={numbers}
            selectedNumbers={selectedNumbers}
            onToggleNumber={toggleNumber}
            formatNumber={formatNumber}
            selectionLimitReached={selectionLimitReached}
            reservedNumbers={reservedNumbers}
          />

          <section className="mt-5 rounded-lg bg-white/85 p-4 text-left shadow-sm ring-1 ring-slate-200">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500">
              Current picks
            </h2>
            {selectedList.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedList.map((number) => (
                  <span
                    key={number}
                    className="rounded-md bg-cyan-100 px-3 py-1 text-sm font-black text-cyan-950 ring-1 ring-cyan-200"
                  >
                    {formatNumber(number)}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm font-medium text-slate-500">
                No numbers selected yet.
              </p>
            )}
          </section>

          <section className="mt-5 rounded-lg bg-white/85 p-4 text-left shadow-sm ring-1 ring-slate-200">
            <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500">
              Sheet {currentPage + 1} client summary
            </h2>
            {clientSummaries.length > 0 ? (
              <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {clientSummaries.map((client, clientIndex) => (
                  <article
                    key={client.id}
                    className="flex items-start justify-between gap-3 rounded-md bg-slate-50 p-3 ring-1 ring-slate-200"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-black text-slate-950">
                        {clientIndex + 1}. {client.name}
                      </p>
                      <p className="mt-2 min-h-5 text-sm font-semibold text-cyan-900">
                        {client.numbers.map(formatNumber).join(', ')}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        aria-label={`Edit ${client.name}`}
                        title="Edit"
                        onClick={() => editClient(client.id)}
                        className="rounded-md p-2 text-slate-500 transition hover:bg-cyan-100 hover:text-cyan-700 focus:outline-none focus:ring-4 focus:ring-cyan-100"
                      >
                        <Pencil size={16} strokeWidth={2.4} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${client.name}`}
                        title="Delete"
                        onClick={() => deleteClient(client.id)}
                        className="rounded-md p-2 text-slate-500 transition hover:bg-rose-100 hover:text-rose-700 focus:outline-none focus:ring-4 focus:ring-rose-100"
                      >
                        <Trash2 size={16} strokeWidth={2.4} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm font-medium text-slate-500">
                No clients added to this sheet yet.
              </p>
            )}
          </section>
        </section>
      </section>
    </main>
  )
}

export default App
