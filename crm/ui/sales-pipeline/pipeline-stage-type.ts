/**
 * Represents a stage in the sales pipeline
 */
export type PipelineStageType = {
  /**
   * Unique identifier for the stage
   */
  id: string;
  
  /**
   * Display name of the stage
   */
  name: string;
  
  /**
   * Order/position of the stage in the pipeline (1-based)
   */
  order: number;
};