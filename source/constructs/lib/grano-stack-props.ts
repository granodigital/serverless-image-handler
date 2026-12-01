// Grano customization: the name and protection of the deployed stack. `scripts/stack.sh` deploys
// change sets to this stack name, so losing it in an upstream merge would create a new stack.
export const GRANO_STACK_PROPS = {
  stackName: "grano-serverless-image-handler-2",
  terminationProtection: true,
} as const;
