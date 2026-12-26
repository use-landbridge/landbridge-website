import {
  faCheck,
  faPeopleArrows,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionWrapper from "@/components/ui/SectionWrapper";

interface Cell {
  text: string;
  good: boolean;
}

const yes = (text: string): Cell => ({ text, good: true });
const no = (text: string): Cell => ({ text, good: false });

const columns = ["Landbridge", "Agency", "FSBO"];

// "No" is left off Negotiations: the seller and buyer agree terms themselves.
const rows: { no: boolean; label: string; cells: Cell[] }[] = [
  { no: true, label: "agent fees", cells: [yes("No fees"), no("5-6%"), no("2-3%*")] },
  { no: true, label: "closing costs", cells: [yes("No costs"), no("2-4%"), no("2-4%*")] },
  { no: true, label: "repairs", cells: [yes("Sell as-is"), no("Often required"), no("Often required")] },
  { no: false, label: "Negotiations", cells: [yes("You and the buyer agree terms"), yes("Agent mediates"), no("Seller negotiates")] },
  { no: true, label: "open houses", cells: [yes("Not required"), no("Often required"), no("Often required")] },
  { no: true, label: "paperwork", cells: [yes("Landbridge manages"), no("Agent and seller manage"), no("Seller manages")] },
  { no: true, label: "marketing", cells: [yes("Off-market"), yes("Agent manages"), no("Seller manages")] },
  { no: true, label: "signage", cells: [yes("Private sale"), no("Yard signs and listings"), no("Yard signs and listings")] },
  { no: true, label: "hassle", cells: [yes("Hands-off"), no("Agent and seller manage"), no("Seller manages")] },
  { no: true, label: "delays", cells: [yes("Typically 30-45 days"), no("Typically 60-90 days"), no("Often 90+ days")] },
  { no: true, label: "banks", cells: [yes("Direct wire transfer"), no("Contingencies & appraisals"), no("Contingencies & appraisals")] },
];

const summary = [
  "No cost, hands-off, quick and private cash closing",
  "Higher cost (7-10%) and contingencies",
  "Lower cost (4-7%), hands-on, hidden fees*",
];

const head = (i: number) =>
  i === 0 ? "bg-accent-secondary" : "bg-white";

function RowLabel({ row }: { row: (typeof rows)[number] }) {
  return (
    <>
      {row.no && <strong className="font-bold">No </strong>}
      {row.label}
    </>
  );
}

function CellMark({ cell }: { cell: Cell }) {
  return (
    <>
      <Icon
        icon={cell.good ? faCheck : faXmark}
        className={`mx-auto h-5 ${cell.good ? "text-accent-secondary" : "text-accent-red"}`}
      />
      <span className="sr-only">{cell.good ? "Good: " : "Drawback: "}</span>
      <span className="mt-0.5 block">{cell.text}</span>
    </>
  );
}

export default function Compare() {
  return (
    <SectionWrapper id="compare" bg="dark">
      <Container>
        <SectionHeading
          icon={faPeopleArrows}
          label="How we compare"
          tone="dark"
          bodyClass="max-w-[880px] text-white"
          title={
            <>
              Sometimes <em>no</em> actually means <em>yes</em>.
            </>
          }
        >
          Say goodbye to the hassles, headaches and hidden costs of selling the
          traditional way — let us handle it for you, on your terms.
        </SectionHeading>

        <table className="-mx-[30px] mt-9 hidden w-[calc(100%+60px)] table-fixed border-separate border-spacing-x-[30px] border-spacing-y-5 text-center font-body text-lg text-white lg:table">
          <thead>
            <tr>
              <td />
              {columns.map((name, i) => (
                <th
                  key={name}
                  scope="col"
                  className={`h-[65px] rounded-[3px] font-semibold text-bg-primary ${head(i)}`}
                >
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className="h-[88px] rounded-[5px] bg-row font-normal"
                >
                  <RowLabel row={row} />
                </th>
                {row.cells.map((cell, i) => (
                  <td key={i} className="whitespace-nowrap">
                    <CellMark cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td />
              {summary.map((text) => (
                <td key={text} className="px-5 pt-6 align-top">
                  <span className="block border-t-2 border-white pt-5 font-semibold leading-[27px]">
                    {text}
                  </span>
                </td>
              ))}
            </tr>
          </tbody>
        </table>

        {/* Phones and tablets: one card per row, same three columns */}
        <div className="mt-10 space-y-4 text-center font-body text-sm lg:hidden">
          <div className="grid grid-cols-3 gap-2">
            {columns.map((name, i) => (
              <span
                key={name}
                className={`rounded-[3px] py-3 font-semibold text-bg-primary ${head(i)}`}
              >
                {name}
              </span>
            ))}
          </div>
          {rows.map((row) => (
            <div key={row.label}>
              <p className="rounded-[5px] bg-row py-2.5 text-base">
                <RowLabel row={row} />
              </p>
              <div className="grid grid-cols-3 gap-2 px-1 py-4">
                {row.cells.map((cell, i) => (
                  <div key={i}>
                    <CellMark cell={cell} />
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="grid grid-cols-3 gap-3">
            {summary.map((text) => (
              <p key={text} className="border-t-2 border-white pt-3 font-semibold">
                {text}
              </p>
            ))}
          </div>
        </div>

        <p className="mt-12 text-center font-body text-sm font-light text-white/60">
          * FSBO sellers may cover buyer&apos;s agent commissions, legal and
          transfer fees, listing and promotion fees, staging, repairs and other
          incidental costs.
        </p>
      </Container>
    </SectionWrapper>
  );
}
