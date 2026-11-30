import type { Company } from "../../../utils/getCompanies";
import CompanyContact from "../CompanyActions/CompanyActions";
import "./cards.css";

interface Props {
  readonly id: string;
  readonly data: readonly Company[];
}
export default function CardsView({ id, data }: Props) {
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
