import { useStore } from "@nanostores/preact";
import type { Company } from "../../../utils/getCompanies";
import CompanyContact from "../CompanyActions/CompanyActions";
import "./table-view.css";
import { $companyId } from "../../../stores/company-id";

interface Props {
  readonly data: readonly Company[];
}

export default function TableView({ data }: Props) {
  const id = useStore($companyId);

  return (
    <table id="table-container">
      <colgroup>
        <col style={{ width: "200px" }} />
        <col />
        <col style={{ width: "140px" }} />
      </colgroup>
      <thead>
        <tr>
          <th>nombre</th>
          <th>especialidades</th>
          <th>acciones</th>
        </tr>
      </thead>
      <tbody>
        {data.map(({ name, specialties, web, linkedin }) => (
          <tr key={name} data-checkpoint={name === id}>
            <td>{name}</td>
            <td>
              <div>{specialties}</div>
            </td>
            <td>
              <CompanyContact
                companyId={name}
                web={web}
                linkedin={linkedin}
                iconContainerClass="contact-icons"
                companySelected={name === id}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
