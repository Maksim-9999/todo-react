import { useContext } from "react";
import Field from "@/shared/ui/Field";
import { TasksContext } from "@/entities/todo";

const SearchTaskForm = (props) => {
  const { styles } = props;
  const { searchQuery, setSearchQuery } = useContext(TasksContext);
  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
      }}
    >
      <Field
        className={styles.field}
        type="search"
        id="search-task"
        label="Search task"
        value={searchQuery}
        onInput={(e) => {
          setSearchQuery(e.target.value);
        }}
      />
    </form>
  );
};

export default SearchTaskForm;
