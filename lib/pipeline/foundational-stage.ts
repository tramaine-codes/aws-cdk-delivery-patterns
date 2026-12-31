import * as cdk from 'aws-cdk-lib';
import type { Construct } from 'constructs';
import { DirectoryStack } from '../directory/directory-stack.js';
import { NetworkStack } from '../network/network-stack.js';

export class FoundationalStage extends cdk.Stage {
  constructor(scope: Construct, id: string, props: cdk.StageProps) {
    super(scope, id, props);

    const { env } = props;
    const { isolatedSubnets, vpc } = new NetworkStack(
      this,
      'AwsCdkDeliveryPatternsNetworkStack',
      { env }
    );

    new DirectoryStack(this, 'AwsCdkDeliveryPatternsDirectoryStack', {
      env,
      subnets: isolatedSubnets,
      vpc,
    });
  }
}
