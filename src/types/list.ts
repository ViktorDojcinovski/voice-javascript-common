import Filter from "./filter";
import Step from "./step";

type List = {
  id: string;
  user: string;
  listName: string;
  listPriority: string;
  filters: Filter[];
  exitStrategy: string;
  exitStrategyDescription: string;
  exitConditionsPositive: [String];
  exitConditionsNegative: [String];
  steps: Step[];
  contacts?: string;
  tags?: string;
  restrictToOwnedLeads?: boolean;
  restrictToOwnedAccounts?: boolean;
  listOwner?: string;
  listActive?: boolean;
};

export default List;
