import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { gql } from "@apollo/client";
import { apolloClient } from "@/lib/apollo";
import {
  TaskStatus,
  UpdateTaskInput,
  UpdateTaskStatusInput,
} from "@/types/task";

// GraphQL Queries and Mutations
const GET_TASKS = gql`
  query GetTasks($status: TaskStatus) {
    tasks(status: $status) {
      id
      title
      description
      status
      dueDate
      createdAt
      updatedAt
    }
  }
`;

const GET_TASK = gql`
  query GetTask($id: ID!) {
    task(id: $id) {
      id
      title
      description
      status
      dueDate
      createdAt
      updatedAt
    }
  }
`;

const CREATE_TASK = gql`
  mutation CreateTask($input: CreateTaskInput!) {
    createTask(input: $input) {
      id
      title
      description
      status
      dueDate
    }
  }
`;

const UPDATE_TASK = gql`
  mutation UpdateTask($input: UpdateTaskInput!) {
    updateTask(input: $input) {
      id
      title
      description
      status
      dueDate
      updatedAt
    }
  }
`;

const UPDATE_TASK_STATUS = gql`
  mutation UpdateTaskStatus($id: ID!, $status: TaskStatus!) {
    updateTaskStatus(id: $id, status: $status) {
      id
      title
      description
      status
      dueDate
      updatedAt
    }
  }
`;

const DELETE_TASK = gql`
  mutation DeleteTask($id: ID!) {
    deleteTask(id: $id)
  }
`;

// Custom Hooks
export const useTasks = (status?: TaskStatus) => {
  return useQuery({
    queryKey: ["tasks", status],
    queryFn: async () => {
      const { data } = await apolloClient.query({
        query: GET_TASKS,
        variables: { status },
       fetchPolicy: 'network-only',
      });
      return data.tasks;
    },

  });
};

export const useTask = (id: string) => {
  return useQuery({
    queryKey: ["task", id],
    queryFn: async () => {
      const { data } = await apolloClient.query({
        query: GET_TASK,
        variables: { id },
        fetchPolicy:'cache-first'
      });
      return data.task;
    },
  });
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: any) => {
      const { data } = await apolloClient.mutate({
        mutation: CREATE_TASK,
        variables: { input },
      });
      return data.createTask;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: UpdateTaskInput) => {
      console.log(input,'in mut')
      const { data } = await apolloClient.mutate({
        mutation: UPDATE_TASK,
        variables: { input },
      });
      return data.updateTask;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["task", data.id] });
    },
  });
};

export const useUpdateTaskStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, status }: UpdateTaskStatusInput) => {
      const { data } = await apolloClient.mutate({
        mutation: UPDATE_TASK_STATUS,
        variables: { id, status },
      });
      return data.updateTaskStatus;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["task", data.id] });
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await apolloClient.mutate({
        mutation: DELETE_TASK,
        variables: { id },
      });
      return data.deleteTask;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};
