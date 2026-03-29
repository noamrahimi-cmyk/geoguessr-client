export interface ShapeCoordinate {
  lat: number;
  lng: number;
}

export interface DrawnShapeUrl {
  shapeType: 'circle' | 'polygon';
  coordinates: ShapeCoordinate[];
  /** Radius in metres — present only for circles. */
  circleRadius?: number;
}
