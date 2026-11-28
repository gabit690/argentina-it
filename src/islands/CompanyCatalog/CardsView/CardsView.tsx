import { useStore } from "@nanostores/preact";
import type { Company } from "../../../utils/getCompanies";
import CompanyContact from "../CompanyActions/CompanyActions";
import "./cards.css";
import { $companyId } from "../../../stores/company-id";

interface Props {
  readonly data: readonly Company[];
}
export default function CardsView({ data }: Props) {
  const id = useStore($companyId);

  return (
    <div id="cards-container">
      {data.map(({ name, specialties, web, linkedin }) => (
        <div data-checkpoint={name === id} class="card" key={name}>
          <div class="card-header">{name}</div>
          <div class="card-body">{specialties}</div>
          <div class="card-footer">
            <CompanyContact
              companyId={name}
              web={web}
              linkedin={linkedin}
              iconContainerClass="footer-icons"
              companySelected={name === id}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
