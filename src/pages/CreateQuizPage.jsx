import { useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { Button, Grid, Stack, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import SaveIcon from "@mui/icons-material/Save";
import { addQuestions } from "../store/questionReducer";
import PageHeader from "../components/common/PageHeader";
import QuestionForm from "../components/questions/QuestionForm";
import QuestionTypeDialog from "../components/modals/QuestionTypeDialog";
import SuccessDialog from "../components/modals/SuccessDialog";
import { generateId } from "../utils/id";
import { useNavigate } from "react-router-dom";

const defaultQuestion = (type) => ({
  id: generateId(),
  type,
  title: "",
  question: "",
  options: [],
  correctAnswerIndex: "",
});

const CreateQuizPage = () => {
  const [questionType, setQuestionType] = useState("mcq-single");
  const [showTypeDialog, setShowTypeDialog] = useState(true);
  const [questionForms, setQuestionForms] = useState([
    defaultQuestion("mcq-single"),
  ]);
  const [errors, setErrors] = useState({});
  const [successOpen, setSuccessOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validationRules = useMemo(
    () => ({
      title: { min: 10, max: 30 },
      question: { min: 10, max: 200 },
    }),
    []
  );

  const handleFormChange = (id, nextData) => {
    setQuestionForms((prev) =>
      prev.map((form) => (form.id === id ? nextData : form))
    );
    setErrors((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handleAddQuestion = () => {
    setQuestionForms((prev) => [...prev, defaultQuestion(questionType)]);
  };

  const handleRemoveQuestion = (id) => {
    setQuestionForms((prev) => prev.filter((form) => form.id !== id));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const validateForm = (form) => {
    const formErrors = {};
    const trimmedTitle = form.title.trim();
    const trimmedQuestion = form.question.trim();

    if (
      trimmedTitle.length < validationRules.title.min ||
      trimmedTitle.length > validationRules.title.max
    ) {
      formErrors.title = "Title should be between 10 and 30 characters.";
    }

    if (
      trimmedQuestion.length < validationRules.question.min ||
      trimmedQuestion.length > validationRules.question.max
    ) {
      formErrors.question = "Question should be between 10 and 200 characters.";
    }

    if (form.options.length < 2) {
      formErrors.options = "Atleast two option required to save question";
    }

    if (
      form.correctAnswerIndex === "" ||
      Number.isNaN(form.correctAnswerIndex)
    ) {
      formErrors.correctAnswerIndex = "Select a correct answer.";
    }

    return formErrors;
  };

  const handleSave = () => {
    const validationResult = {};
    let hasErrors = false;

    questionForms.forEach((form) => {
      const result = validateForm(form);
      if (Object.keys(result).length > 0) {
        hasErrors = true;
        validationResult[form.id] = result;
      }
    });

    setErrors(validationResult);

    if (hasErrors) {
      return;
    }

    const preparedQuestions = questionForms.map((form) => ({
      id: generateId(),
      type: form.type,
      title: form.title.trim(),
      question: form.question.trim(),
      options: form.options,
      correctAnswerIndex: form.correctAnswerIndex,
      status: "active",
      createdAt: new Date().toISOString(),
    }));

    dispatch(addQuestions(preparedQuestions));
    setSuccessOpen(true);
    setQuestionForms([defaultQuestion(questionType)]);
    setErrors({});
  };

  return (
    <>
      <PageHeader
        title="Create Quiz"
        subtitle="Select a question type and build your quiz with multiple MCQ questions."
        action={
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            <Button
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={handleAddQuestion}
            >
              Add Question
            </Button>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              onClick={handleSave}
            >
              Save Questions
            </Button>
          </Stack>
        }
      />

      <Grid container spacing={3}>
        <Grid
          item
          xs={12}
          sx={{ display: "flex", alignItems: "center", gap: 2 }}
        >
          <Typography variant="subtitle1" color="text.secondary">
            Question Type:{" "}
            {questionType === "mcq-single"
              ? "MCQ (single correct)"
              : questionType}
          </Typography>
          <Button variant="text" onClick={() => setShowTypeDialog(true)}>
            Change type
          </Button>
        </Grid>
        <Grid item xs={12}>
          {questionForms.map((form, index) => (
            <QuestionForm
              key={form.id}
              index={index}
              data={form}
              errors={errors[form.id] || {}}
              onChange={(next) => handleFormChange(form.id, next)}
              onRemove={() => handleRemoveQuestion(form.id)}
            />
          ))}
        </Grid>
      </Grid>

      <QuestionTypeDialog
        open={showTypeDialog}
        value={questionType}
        onChange={(value) => {
          setQuestionType(value);
          setQuestionForms([defaultQuestion(value)]);
          setShowTypeDialog(false);
        }}
        onClose={() => setShowTypeDialog(false)}
      />

      <SuccessDialog
        open={successOpen}
        onClose={() => setSuccessOpen(false)}
        onPrimary={() => {
          setSuccessOpen(false);
          navigate("/my-quizzes");
        }}
        primaryLabel="View all questions"
        secondaryLabel="Close"
      />
    </>
  );
};

export default CreateQuizPage;
