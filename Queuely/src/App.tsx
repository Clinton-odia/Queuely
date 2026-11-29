import { useState } from "react";
import "./landing.css";

const STATUSES = ["Open", "In progress", "Closed"] as const;

interface TicketItem {
  id: string;
  title: string;
  owner: string;
  status: number;
}

interface TicketProps {
  ticket: TicketItem;
  onAdvance: () => void;
}

function Ticket({ ticket, onAdvance }: TicketProps) {
  const status = STATUSES[ticket.status] ?? STATUSES[0];
  return (
    <article className={`ticket ticket--${ticket.status}`}>
      <div className="ticket__main">
        <p className="ticket__id">{ticket.id}</p>
        <h3 className="ticket__title">{ticket.title}</h3>
        <p className="ticket__owner">
          <span className="ticket__owner-label">Assigned to</span> {ticket.owner}
        </p>
      </div>
      <div className="ticket__stub">
        <button
          type="button"
          className="ticket__status"
          onClick={onAdvance}
          aria-label={`${ticket.id} is ${status}. Move to next status`}
        >
          {status}
        </button>
      </div>
    </article>
  );
}

export default function Landing() {
  const [tickets, setTickets] = useState<TicketItem[]>(INITIAL_TICKETS);

  const advance = (id: string) =>
    setTickets((list) =>
      list.map((t) => (t.id === id ? { ...t, status: (t.status + 1) % STATUSES.length } : t))
    );

  return (
    <div className="lp">
      <header className="lp__nav">
        <a className="lp__logo" href="#top">Queuely</a>
        <nav className="lp__navlinks" aria-label="Main">
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
          <a className="btn btn--ghost" href="/login">Sign in</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero__copy">
            <h1>Every request gets a ticket. Every ticket gets an owner.</h1>
            <p className="hero__lead">
              Queuely is a small, fast help desk for teams that are tired of requests living in
              chat threads and inboxes. Log it, assign it, close it.
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="/app">Open the board</a>
              <a className="btn btn--ghost" href="#how">See how it works</a>
            </div>
            <p className="hero__note">Free while we are in beta. No card needed.</p>
          </div>

          <div className="hero__board" aria-label="Example tickets">
            <p className="hero__hint">Try it: click a status to move a ticket forward.</p>
            {tickets.map((t) => (
              <Ticket key={t.id} ticket={t} onAdvance={() => advance(t.id)} />
            ))}
          </div>
        </section>

        <section className="how" id="how">
          <h2>From “can someone look at this?” to done</h2>
          <ol className="how__steps">
            <li>
              <h3>Log it</h3>
              <p>Anyone on the team files a ticket with a title, details and a priority. It takes under a minute.</p>
            </li>
            <li>
              <h3>Assign it</h3>
              <p>One person owns each ticket, so nothing sits waiting for someone else to pick it up.</p>
            </li>
            <li>
              <h3>Close it</h3>
              <p>Move the ticket to Closed when it is fixed. The history stays, so you can find it later.</p>
            </li>
          </ol>
        </section>

        <section className="features" id="features">
          <h2>Only what a help desk needs</h2>
          <dl className="features__list">
            <div>
              <dt>Three statuses</dt>
              <dd>Open, In progress and Closed. No custom workflow to set up first.</dd>
            </div>
            <div>
              <dt>Priority levels</dt>
              <dd>Mark tickets Low, Medium or High and sort the board by what matters today.</dd>
            </div>
            <div>
              <dt>Search and filter</dt>
              <dd>Find a ticket by title, owner or status in a couple of keystrokes.</dd>
            </div>
            <div>
              <dt>Works on your phone</dt>
              <dd>Check the queue and update a ticket from anywhere.</dd>
            </div>
          </dl>
        </section>

        <section className="cta">
          <div className="cta__copy">
            <h2>Start with one ticket.</h2>
            <p className="cta__lead">Stop losing requests in chat. Free while in beta.</p>
          </div>
          <a className="btn btn--primary" href="/app">Open the board</a>
        </section>
      </main>

      <footer className="lp__footer">
        <p>Queuely is a demo project.</p>
        <a href="https://github.com/Clinton-odia/Queuely" target="_blank" rel="noreferrer">GitHub ↗</a>
      </footer>
    </div>
  );
}

const INITIAL_TICKETS: TicketItem[] = [
  { id: "Q-104", title: "Printer on floor 2 jams on every double-sided job", owner: "Ada", status: 0 },
  { id: "Q-103", title: "New hire needs laptop and VPN access by Monday", owner: "Tunde", status: 1 },
  { id: "Q-102", title: "Invoice 2291 shows the wrong billing address", owner: "Ife", status: 2 },
];
